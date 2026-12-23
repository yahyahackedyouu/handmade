"""Run an Antigravity conversation from a prompt file and save the response.

Usage: python tools/run_agy.py --model gemini-4-neon-high --title "Strategy" --in prompts/x.md --out docs/ai_logs/x.md
"""
import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import agy_client  # noqa: E402


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", default="flash")
    ap.add_argument("--title", default="Task")
    ap.add_argument("--in", dest="infile", required=True)
    ap.add_argument("--out", dest="outfile", required=True)
    ap.add_argument("--timeout", type=int, default=300)
    args = ap.parse_args()
    prompt = Path(args.infile).read_text(encoding="utf-8")
    out = agy_client.new_conversation(args.model, args.title, prompt, timeout=args.timeout)
    outpath = Path(args.outfile)
    outpath.parent.mkdir(parents=True, exist_ok=True)
    outpath.write_text(
        f"<!-- Antigravity model requested: {args.model}; title: {args.title} -->\n\n{out}\n",
        encoding="utf-8",
    )
    print(outpath)
    print(out[:1200])


if __name__ == "__main__":
    main()
