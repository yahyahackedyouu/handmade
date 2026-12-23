const { expect } = require("chai");
const { ethers } = require("hardhat");
const { loadFixture, time } = require("@nomicfoundation/hardhat-network-helpers");

const HASH_A = ethers.id("handmade-work-a");
const HASH_B = ethers.id("handmade-work-b");

describe("HandmadeRegistry", function () {
  async function deployFixture() {
    const [alice, bob, carol] = await ethers.getSigners();
    const Registry = await ethers.getContractFactory("HandmadeRegistry");
    const registry = await Registry.deploy();
    await registry.waitForDeployment();
    return { registry, alice, bob, carol };
  }

  it("starts empty at nextId 1", async function () {
    const { registry } = await loadFixture(deployFixture);
    expect(await registry.nextId()).to.equal(1);
    expect(await registry.totalEntries()).to.equal(0);
  });

  it("attests a work, stores it, emits an event and verifies by hash", async function () {
    const { registry, alice } = await loadFixture(deployFixture);
    const title = "Thumb self-portrait";
    const medium = "ink on receipt";
    const statement = "I made this with my own hands. No model painted it for me.";

    const tx = registry.connect(alice).attest(HASH_A, title, medium, statement);
    await expect(tx)
      .to.emit(registry, "Attested")
      .withArgs(1, alice.address, HASH_A, title, medium, statement);
    const receipt = await (await tx).wait();
    const block = await ethers.provider.getBlock(receipt.blockNumber);

    const entry = await registry.getEntry(1);
    expect(entry.creator).to.equal(alice.address);
    expect(entry.timestamp).to.equal(block.timestamp);
    expect(entry.revoked).to.equal(false);
    expect(entry.contentHash).to.equal(HASH_A);
    expect(entry.title).to.equal(title);
    expect(entry.medium).to.equal(medium);
    expect(entry.statement).to.equal(statement);

    const verified = await registry.verify(HASH_A);
    expect(verified.id).to.equal(1);
    expect(verified.creator).to.equal(alice.address);
    expect(verified.timestamp).to.equal(block.timestamp);
    expect(verified.revoked).to.equal(false);
    expect(await registry.totalEntries()).to.equal(1);
  });

  it("assigns sequential ids across creators", async function () {
    const { registry, alice, bob } = await loadFixture(deployFixture);
    await registry.connect(alice).attest(HASH_A, "A", "paper", "Pledge A");
    await registry.connect(bob).attest(HASH_B, "B", "clay", "Pledge B");
    expect(await registry.totalEntries()).to.equal(2);
    expect((await registry.getEntry(1)).creator).to.equal(alice.address);
    expect((await registry.getEntry(2)).creator).to.equal(bob.address);
    expect((await registry.verify(HASH_B)).id).to.equal(2);
  });

  it("rejects zero hash", async function () {
    const { registry, alice } = await loadFixture(deployFixture);
    await expect(
      registry.connect(alice).attest(ethers.ZeroHash, "Title", "paper", "Pledge")
    ).to.be.revertedWithCustomError(registry, "InvalidHash");
  });

  it("rejects duplicate hashes, including after revocation", async function () {
    const { registry, alice, bob } = await loadFixture(deployFixture);
    await registry.connect(alice).attest(HASH_A, "Title", "paper", "Pledge");
    await expect(registry.connect(bob).attest(HASH_A, "Copy", "paper", "Copy"))
      .to.be.revertedWithCustomError(registry, "AlreadyAttested")
      .withArgs(HASH_A, 1);
    await registry.connect(alice).revoke(1);
    await expect(registry.connect(bob).attest(HASH_A, "Copy again", "paper", "Copy"))
      .to.be.revertedWithCustomError(registry, "AlreadyAttested")
      .withArgs(HASH_A, 1);
  });

  it("enforces title, medium and statement byte limits", async function () {
    const { registry, alice } = await loadFixture(deployFixture);
    await expect(registry.connect(alice).attest(HASH_A, "", "paper", "Pledge"))
      .to.be.revertedWithCustomError(registry, "InvalidTitleLength");
    await expect(registry.connect(alice).attest(HASH_A, "x".repeat(81), "paper", "Pledge"))
      .to.be.revertedWithCustomError(registry, "InvalidTitleLength");
    await expect(registry.connect(alice).attest(HASH_A, "Title", "", "Pledge"))
      .to.be.revertedWithCustomError(registry, "InvalidMediumLength");
    await expect(registry.connect(alice).attest(HASH_A, "Title", "m".repeat(33), "Pledge"))
      .to.be.revertedWithCustomError(registry, "InvalidMediumLength");
    await expect(registry.connect(alice).attest(HASH_A, "Title", "paper", ""))
      .to.be.revertedWithCustomError(registry, "InvalidStatementLength");
    await expect(registry.connect(alice).attest(HASH_A, "Title", "paper", "s".repeat(281)))
      .to.be.revertedWithCustomError(registry, "InvalidStatementLength");
    await registry.connect(alice).attest(HASH_A, "t".repeat(80), "m".repeat(32), "s".repeat(280));
    expect(await registry.totalEntries()).to.equal(1);
  });

  it("allows only the creator to revoke, only once, and preserves history", async function () {
    const { registry, alice, bob } = await loadFixture(deployFixture);
    await registry.connect(alice).attest(HASH_A, "Title", "paper", "Pledge");
    await expect(registry.connect(bob).revoke(1)).to.be.revertedWithCustomError(registry, "NotCreator");
    await expect(registry.connect(alice).revoke(1))
      .to.emit(registry, "Revoked")
      .withArgs(1, alice.address);
    await expect(registry.connect(alice).revoke(1)).to.be.revertedWithCustomError(registry, "AlreadyRevoked");
    const entry = await registry.getEntry(1);
    expect(entry.revoked).to.equal(true);
    const verified = await registry.verify(HASH_A);
    expect(verified.revoked).to.equal(true);
    expect(verified.creator).to.equal(alice.address);
    expect(await registry.totalEntries()).to.equal(1);
  });

  it("reverts on unknown ids and returns an empty verification for unknown hashes", async function () {
    const { registry, alice } = await loadFixture(deployFixture);
    await expect(registry.getEntry(0)).to.be.revertedWithCustomError(registry, "EntryNotFound");
    await expect(registry.getEntry(99)).to.be.revertedWithCustomError(registry, "EntryNotFound");
    await expect(registry.connect(alice).revoke(99)).to.be.revertedWithCustomError(registry, "EntryNotFound");
    const verified = await registry.verify(ethers.id("unknown"));
    expect(verified.id).to.equal(0);
    expect(verified.creator).to.equal(ethers.ZeroAddress);
    expect(verified.timestamp).to.equal(0);
    expect(verified.revoked).to.equal(false);
  });

  it("records block timestamps across time", async function () {
    const { registry, alice } = await loadFixture(deployFixture);
    await registry.connect(alice).attest(HASH_A, "A", "paper", "Pledge A");
    await time.increase(3600);
    await registry.connect(alice).attest(HASH_B, "B", "paper", "Pledge B");
    const a = await registry.getEntry(1);
    const b = await registry.getEntry(2);
    expect(b.timestamp - a.timestamp).to.be.closeTo(3600, 2);
  });

  it("handles multiple entries from the same creator and keeps lookups consistent", async function () {
    const { registry, alice } = await loadFixture(deployFixture);
    for (let i = 0; i < 5; i++) {
      const hash = ethers.id(`work-${i}`);
      await registry.connect(alice).attest(hash, `Work ${i}`, "pencil", `Pledge ${i}`);
    }
    expect(await registry.totalEntries()).to.equal(5);
    for (let i = 0; i < 5; i++) {
      const hash = ethers.id(`work-${i}`);
      const v = await registry.verify(hash);
      expect(v.id).to.equal(i + 1);
      expect((await registry.getEntry(i + 1)).title).to.equal(`Work ${i}`);
    }
  });
});
