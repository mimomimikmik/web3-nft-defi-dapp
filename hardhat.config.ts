import type { HardhatUserConfig } from "hardhat/config";
import hardhatEthers from "@nomicfoundation/hardhat-ethers";
import hardhatMocha from "@nomicfoundation/hardhat-mocha";
import hardhatEthersChaiMatchers from "@nomicfoundation/hardhat-ethers-chai-matchers"; // <-- Paket baru
import * as dotenv from "dotenv";

dotenv.config();

const PRIVATE_KEY = process.env.PRIVATE_KEY;
const isValidPrivateKey = PRIVATE_KEY && PRIVATE_KEY.startsWith("0x") && PRIVATE_KEY.length === 66;

const config: HardhatUserConfig = {
  solidity: "0.8.28",
  plugins: [
    hardhatEthers,
    hardhatMocha,
    hardhatEthersChaiMatchers // <-- Daftarkan di sini
  ],
  networks: {
    localhost: {
      type: "http",
      url: "http://127.0.0.1:8545",
    },
    sepolia: {
      type: "http",
      url: process.env.SEPOLIA_RPC_URL || "https://rpc.sepolia.org",
      accounts: isValidPrivateKey ? [PRIVATE_KEY] : [],
    },
  },
};

export default config;