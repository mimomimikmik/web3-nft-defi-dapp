import { useState } from "react";

export default function WalletConnect() {
  const [account, setAccount] = useState(null);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        setAccount(accounts[0]);
      } catch (error) {
        console.error("User ditolak:", error);
      }
    } else {
      alert("Silakan instal ekstensi MetaMask terlebih dahulu!");
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      {account ? (
        <p>🟢 Terhubung: {account.slice(0, 6)}...{account.slice(-4)}</p>
      ) : (
        <button onClick={connectWallet} style={{ padding: "10px 20px", cursor: "pointer" }}>
          🦊 Connect Wallet
        </button>
      )}
    </div>
  );
}