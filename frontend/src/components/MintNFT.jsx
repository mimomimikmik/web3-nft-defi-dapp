import { useState } from "react";
import { getContracts } from "../utils/contracts";
import { ethers } from "ethers";

export default function MintNFT() {
  const [uri, setUri] = useState("ipfs://QmTest");
  const [loading, setLoading] = useState(false);

  const handleMint = async () => {
    try {
      setLoading(true);
      const { nft } = await getContracts();
      const price = await nft.mintPrice();
      
      const tx = await nft.mint(uri, { value: price });
      await tx.wait();
      alert("🎉 NFT berhasil di-mint!");
    } catch (error) {
      console.error(error);
      alert("Gagal mint: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", margin: "10px 0" }}>
      <h3>Mint NFT Baru</h3>
      <input 
        type="text" 
        value={uri} 
        onChange={(e) => setUri(e.target.value)} 
        placeholder="Masukkan IPFS URI"
        style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
      />
      <button onClick={handleMint} disabled={loading} style={{ padding: "10px 20px" }}>
        {loading ? "Memproses..." : "Mint NFT (0.01 ETH)"}
      </button>
    </div>
  );
}