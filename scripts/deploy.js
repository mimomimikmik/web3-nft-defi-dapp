import hre from "hardhat";

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  // 1. Deploy Token (ERC-20)
  const Token = await hre.ethers.getContractFactory("MyToken");
  const token = await Token.deploy(1000000);
  await token.waitForDeployment();
  const tokenAddress = await token.getAddress();
  console.log("✅ MyToken deployed to:", tokenAddress);

  // 2. Deploy NFT (ERC-721)
  const NFT = await hre.ethers.getContractFactory("MyNFT");
  const nft = await NFT.deploy();
  await nft.waitForDeployment();
  const nftAddress = await nft.getAddress();
  console.log("✅ MyNFT deployed to:", nftAddress);

  // 3. Deploy Staking
  const Staking = await hre.ethers.getContractFactory("NFTStaking");
  const staking = await Staking.deploy(nftAddress, tokenAddress);
  await staking.waitForDeployment();
  const stakingAddress = await staking.getAddress();
  console.log("✅ NFTStaking deployed to:", stakingAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});