import WalletConnect from "./components/WalletConnect";
import MintNFT from "./components/MintNFT";
import StakeNFT from "./components/StakeNFT";

export default function App() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif", maxWidth: "600px", margin: "0 auto" }}>
      <h1>W3GG Protocol dApp</h1>
      <p>Web3 NFT DeFi Marketplace & Staking</p>
      
      <WalletConnect />
      
      <hr style={{ margin: "20px 0" }} />
      
      <MintNFT />
      
      <StakeNFT />
    </div>
  );
}