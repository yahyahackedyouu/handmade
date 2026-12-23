const { expect } = require("chai");
const { ethers } = require("hardhat");
const { loadFixture } = require("@nomicfoundation/hardhat-network-helpers");

describe("HandmadeToken", function () {
  async function deployFixture() {
    const [deployer, recipient, alice, bob] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("HandmadeToken");
    const token = await Token.deploy(recipient.address);
    await token.waitForDeployment();
    return { token, deployer, recipient, alice, bob };
  }

  it("has the exact name, symbol, decimals and fixed supply", async function () {
    const { token, recipient } = await loadFixture(deployFixture);
    expect(await token.name()).to.equal("HANDMADE");
    expect(await token.symbol()).to.equal("HANDMADE");
    expect(await token.decimals()).to.equal(18);
    expect(await token.MAX_SUPPLY()).to.equal(ethers.parseEther("1000000000"));
    expect(await token.totalSupply()).to.equal(ethers.parseEther("1000000000"));
    expect(await token.balanceOf(recipient.address)).to.equal(ethers.parseEther("1000000000"));
  });

  it("rejects a zero recipient", async function () {
    const Token = await ethers.getContractFactory("HandmadeToken");
    await expect(Token.deploy(ethers.ZeroAddress)).to.be.revertedWithCustomError(Token, "ZeroRecipient");
  });

  it("transfers with no tax and emits standard Transfer events", async function () {
    const { token, recipient, alice } = await loadFixture(deployFixture);
    const amount = ethers.parseEther("12345");
    const before = await token.balanceOf(recipient.address);
    await expect(token.connect(recipient).transfer(alice.address, amount))
      .to.emit(token, "Transfer")
      .withArgs(recipient.address, alice.address, amount);
    expect(await token.balanceOf(alice.address)).to.equal(amount);
    expect(await token.balanceOf(recipient.address)).to.equal(before - amount);
    expect(await token.totalSupply()).to.equal(ethers.parseEther("1000000000"));
  });

  it("supports standard allowances and transferFrom", async function () {
    const { token, recipient, alice, bob } = await loadFixture(deployFixture);
    const amount = ethers.parseEther("500");
    await token.connect(recipient).approve(alice.address, amount);
    expect(await token.allowance(recipient.address, alice.address)).to.equal(amount);
    await token.connect(alice).transferFrom(recipient.address, bob.address, amount);
    expect(await token.balanceOf(bob.address)).to.equal(amount);
    expect(await token.allowance(recipient.address, alice.address)).to.equal(0);
  });

  it("exposes no owner, mint, pause, blacklist or upgrade functions", async function () {
    const { token } = await loadFixture(deployFixture);
    const fragmentNames = token.interface.fragments.map((f) => f.name).filter(Boolean);
    for (const forbidden of ["owner", "mint", "pause", "unpause", "blacklist", "upgradeTo", "setTax"]) {
      expect(fragmentNames).to.not.include(forbidden);
    }
  });
});
