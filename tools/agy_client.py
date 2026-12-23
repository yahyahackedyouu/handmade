"""Small local client for the user's Antigravity subscription (agentapi + local conversation DB).

Usage:
  python agy_client.py new --model flash --title "Research" "prompt"
  python agy_client.py send <conversation_id> "prompt"
  python agy_client.py wait <conversation_id> [timeout_seconds]

The helper never reads or prints account credentials; it only uses the local daemon's
ephemeral loopback CSRF token, kept in memory.
"""
from __future__ import annotations

import argparse
import glob
import json
import os
import sqlite3
import subprocess
import sys
import time
from pathlib import Path

HOME = Path.home()
AGY_DIR = HOME / ".gemini" / "antigravity"
AGENTAPI = AGY_DIR / "bin" / "agentapi.bat"
CONV_DIR = AGY_DIR / "conversations"
DAEMON_DIR = AGY_DIR / "daemon"


def latest_hub() -> dict:
    hubs = []
    for p in glob.glob(str(DAEMON_DIR / "hub_*.json")):
        try:
            d = json.loads(Path(p).read_text(encoding="utf-8"))
            d["_mtime"] = os.path.getmtime(p)
            hubs.append(d)
        except Exception:
            pass
    if not hubs:
        raise SystemExit("No Antigravity daemon hub found. Launch Antigravity first.")
    hubs.sort(key=lambda d: d["_mtime"], reverse=True)
    return hubs[0]


def agentapi(args: list[str], timeout: int = 60) -> str:
    hub = latest_hub()
    env = os.environ.copy()
    env["ANTIGRAVITY_LS_ADDRESS"] = f"http://127.0.0.1:{hub['httpPort']}"
    env["ANTIGRAVITY_CSRF_TOKEN"] = hub["csrfToken"]
    p = subprocess.run(["cmd", "/c", str(AGENTAPI), *args], capture_output=True, text=True,
                       encoding="utf-8", errors="replace", env=env, timeout=timeout)
    out = (p.stdout or "") + (p.stderr or "")
    return out.strip()


def rd_varint(b: bytes, i: int):
    r = 0
    s = 0
    while True:
        x = b[i]
        i += 1
        r |= (x & 127) << s
        if not (x & 128):
            return r, i
        s += 7


def parse(b: bytes):
    i = 0
    out = []
    while i < len(b):
        try:
            tag, i = rd_varint(b, i)
        except Exception:
            return out
        f, w = tag >> 3, tag & 7
        if f == 0:
            return out
        if w == 0:
            v, i = rd_varint(b, i)
            out.append((f, 0, v))
        elif w == 1:
            out.append((f, 1, b[i:i + 8])); i += 8
        elif w == 2:
            l, i = rd_varint(b, i)
            out.append((f, 2, b[i:i + l])); i += l
        elif w == 5:
            out.append((f, 5, b[i:i + 4])); i += 4
        else:
            return out
    return out


def get_field(b: bytes, field: int):
    for f, w, v in parse(b):
        if f == field and w == 2:
            return v
    return None


def extract_text(payload: bytes) -> str:
    """Assistant message text lives in top-level field 20 -> field 1."""
    f20 = get_field(payload, 20)
    if not f20:
        return ""
    t = get_field(f20, 1)
    return t.decode("utf-8", "replace") if t else ""


def read_steps(conv_id: str):
    db = CONV_DIR / f"{conv_id}.db"
    if not db.exists():
        return []
    try:
        con = sqlite3.connect(f"file:{db}?mode=ro", uri=True, timeout=2)
        rows = con.execute("select idx, step_type, status, step_payload from steps order by idx").fetchall()
        con.close()
        return rows
    except Exception:
        return []


def relevant_steps(conv_id: str):
    rows = read_steps(conv_id)
    out = []
    for idx, st, status, payload in rows:
        if st == 15:
            text = extract_text(payload or b"")
            if text.strip():
                out.append((idx, status, text.strip()))
    return out


def wait_response(conv_id: str, timeout: int = 240, min_idx: int = -1, settle: float = 1.5) -> str:
    deadline = time.time() + timeout
    last = None
    last_change = time.time()
    while time.time() < deadline:
        steps = [s for s in relevant_steps(conv_id) if s[0] > min_idx]
        if steps:
            cur = steps[-1]
            if cur != last:
                last = cur
                last_change = time.time()
            elif time.time() - last_change >= settle:
                return cur[2]
        time.sleep(0.75)
    if last:
        return last[2] + "\n[NOTE: wait timed out; returned latest partial text]"
    return "[No assistant text found before timeout]"


def flatten(prompt: str) -> str:
    """agentapi on Windows only receives the first paragraph when the prompt contains newlines.
    Collapse all whitespace runs (including newlines) to single spaces so the full prompt arrives."""
    import re
    return re.sub(r"\s+", " ", prompt).strip()


def new_conversation(model: str, title: str, prompt: str, timeout: int = 240) -> str:
    out = agentapi(["new-conversation", f"--model={model}", f"--title={title}", flatten(prompt)])
    try:
        j = json.loads(out)
        conv = j["response"]["newConversation"]["conversationId"]
    except Exception:
        print(out, file=sys.stderr)
        raise SystemExit(1)
    print(f"[antigravity] conversation={conv} model={model} title={title}", file=sys.stderr)
    text = wait_response(conv, timeout=timeout)
    return f"CONVERSATION_ID: {conv}\n{text}"


def send_message(conv_id: str, prompt: str, timeout: int = 240) -> str:
    before = relevant_steps(conv_id)
    min_idx = before[-1][0] if before else -1
    out = agentapi(["send-message", conv_id, flatten(prompt)])
    if '"error"' in out and '"response": {}' in out:
        print(out, file=sys.stderr)
        raise SystemExit(1)
    text = wait_response(conv_id, timeout=timeout, min_idx=min_idx)
    return text


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    p_new = sub.add_parser("new")
    p_new.add_argument("--model", default="flash")
    p_new.add_argument("--title", default="Task")
    p_new.add_argument("--timeout", type=int, default=240)
    p_new.add_argument("prompt")
    p_send = sub.add_parser("send")
    p_send.add_argument("conv_id")
    p_send.add_argument("--timeout", type=int, default=240)
    p_send.add_argument("prompt")
    p_wait = sub.add_parser("wait")
    p_wait.add_argument("conv_id")
    p_wait.add_argument("--timeout", type=int, default=240)
    p_list = sub.add_parser("history")
    p_list.add_argument("conv_id")
    args = ap.parse_args()
    if args.cmd == "new":
        print(new_conversation(args.model, args.title, args.prompt, args.timeout))
    elif args.cmd == "send":
        print(send_message(args.conv_id, args.prompt, args.timeout))
    elif args.cmd == "wait":
        print(wait_response(args.conv_id, args.timeout))
    elif args.cmd == "history":
        for idx, status, text in relevant_steps(args.conv_id):
            print(f"--- step {idx} (status {status}) ---\n{text}\n")


if __name__ == "__main__":
    main()
