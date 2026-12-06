import { expect } from "chai";
import hre from "hardhat";

describe("NFTStaking", function () {
  let token, nft, staking, owner, user, ethers, connection;

  beforeEach(async () => {
    // Simpan connection ke variabel global agar bisa dipakai di dalam it()
    connection = await hre.network.create();
    ethers = connection.ethers;

    [owner, user] = await ethers.getSigners();

    const Token = await ethers.getContractFactory("MyToken");
    token = await Token.deploy(1000000);
    await token.waitForDeployment();

    const NFT = await ethers.getContractFactory("MyNFT");
    nft = await NFT.deploy();
    await nft.waitForDeployment();

    const Staking = await ethers.getContractFactory("NFTStaking");
    staking = await Staking.deploy(await nft.getAddress(), await token.getAddress());
    await staking.waitForDeployment();

    await token.transfer(await staking.getAddress(), ethers.parseEther("1000"));
  });

  it("Harus bisa mint dan stake NFT", async () => {
    await nft.connect(user).mint("ipfs://QmTest", { value: ethers.parseEther("0.01") });
    await nft.connect(user).approve(await staking.getAddress(), 0);
    
    await expect(staking.connect(user).stake(0))
      .to.emit(staking, "Staked")
      .withArgs(user.address, 0);

    expect(await nft.ownerOf(0)).to.equal(await staking.getAddress());
  });

  it("Harus mengakumulasi reward dan bisa unstake", async () => {
    await nft.connect(user).mint("ipfs://QmTest", { value: ethers.parseEther("0.01") });
    await nft.connect(user).approve(await staking.getAddress(), 0);
    await staking.connect(user).stake(0);

    // Gunakan 'connection' untuk memanipulasi waktu jaringan
    await connection.provider.send("evm_increaseTime", [3600]);
    await connection.provider.send("evm_mine");

    const reward = await staking.pendingReward(user.address, 0);
    expect(reward).to.be.gt(0);

    await staking.connect(user).unstake(0);
    
    expect(await nft.ownerOf(0)).to.equal(user.address);
  });
});