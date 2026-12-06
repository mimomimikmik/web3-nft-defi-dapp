import { ethers } from "ethers";
import addresses from "./addresses.json";
import MyNFTABI from "./MyNFT.json";
import MyTokenABI from "./MyToken.json";
import NFTStakingABI from "./NFTStaking.json";

export const getContracts = async () => {
  if (!window.ethereum) throw new Error("MetaMask tidak terinstal!");

  // Meminta akses akun MetaMask
  await window.ethereum.request({ method: "eth_requestAccounts" });
  
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();

  const nft = new ethers.Contract(addresses.nft, MyNFTABI.abi, signer);
  const token = new ethers.Contract(addresses.token, MyTokenABI.abi, signer);
  const staking = new ethers.Contract(addresses.staking, NFTStakingABI.abi, signer);

  return { nft, token, staking, signer };
};