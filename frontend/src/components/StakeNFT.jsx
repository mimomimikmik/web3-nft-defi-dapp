import { useState } from "react";
import { getContracts } from "../utils/contracts";

export default function StakeNFT() {
  const [tokenId, setTokenId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleStake = async () => {
    try {
      setLoading(true);
      const { nft, staking } = await getContracts();
      
      // 1. Approve NFT ke kontrak staking
      const approveTx = await nft.approve(await staking.getAddress(), tokenId);
      await approveTx.wait();

      // 2. Lakukan stake
      const stakeTx = await staking.stake(tokenId);
      await stakeTx.wait();
      alert(`🎉 NFT #${tokenId} berhasil di-stake!`);
    } catch (error) {
      console.error(error);
      alert("Gagal stake: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUnstake = async () => {
    try {
      setLoading(true);
      const { staking } = await getContracts();
      const tx = await staking.unstake(tokenId);
      await tx.wait();
      alert(`🎉 NFT #${tokenId} berhasil di-unstake!`);
    } catch (error) {
      console.error(error);
      alert("Gagal unstake: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", margin: "10px 0" }}>
      <h3>Stake / Unstake NFT</h3>
      <input 
        type="number" 
        value={tokenId} 
        onChange={(e) => setTokenId(e.target.value)} 
        placeholder="Masukkan Token ID (contoh: 0)"
        style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
      />
      <button onClick={handleStake} disabled={loading} style={{ marginRight: "10px", padding: "10px 20px" }}>
        {loading ? "Memproses..." : "Stake NFT"}
      </button>
      <button onClick={handleUnstake} disabled={loading} style={{ padding: "10px 20px" }}>
        {loading ? "Memproses..." : "Unstake NFT"}
      </button>
    </div>
  );
}