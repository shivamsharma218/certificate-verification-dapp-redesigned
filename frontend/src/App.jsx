import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { CONTRACT_ABI_STRING } from "./contractABI";

function App() {

  const [hash, setHash] = useState("");
  const [result, setResult] = useState("");
  const [contractAddress, setContractAddress] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [account, setAccount] = useState("");

  useEffect(() => {
    loadContractAddress();
    initializeMetaMask();
  }, []);

  async function loadContractAddress() {
    try {
      const response = await fetch("/src/contractAddress.json");
      if (response.ok) {
        const data = await response.json();
        setContractAddress(data.contractAddress);
        console.log("✅ Contract loaded");
      }
    } catch (error) {
      console.error("Contract error:", error);
    }
  }

  async function initializeMetaMask() {
    // Wait for MetaMask to be ready
    let attempts = 0;
    while (!window.ethereum && attempts < 10) {
      await new Promise(resolve => setTimeout(resolve, 100));
      attempts++;
    }

    if (window.ethereum) {
      try {
        // Check if already connected
        const accounts = await window.ethereum.request({
          method: "eth_accounts",
        });
        
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          setIsConnected(true);
          setResult(`✅ Connected: ${accounts[0].slice(0, 6)}...${accounts[0].slice(-4)}`);
        }

        // Listen for account changes
        window.ethereum.on("accountsChanged", (accs) => {
          if (accs.length > 0) {
            setAccount(accs[0]);
            setIsConnected(true);
            setResult(`✅ Connected: ${accs[0].slice(0, 6)}...${accs[0].slice(-4)}`);
          } else {
            setIsConnected(false);
            setAccount("");
            setResult("");
          }
        });

      } catch (error) {
        console.error("MetaMask init error:", error);
      }
    }
  }

  async function connectWallet() {
    try {
      if (!window.ethereum) {
        setResult("❌ MetaMask not found. Install it!");
        return;
      }

      // Check network first
      try {
        const chainId = await window.ethereum.request({
          method: "eth_chainId",
        });
        console.log("Current chain:", chainId);
      } catch (err) {
        console.error("Chain check error:", err);
      }

      // Request connection with timeout
      const connectPromise = window.ethereum.request({
        method: "eth_requestAccounts",
      });

      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Connection timeout")), 5000)
      );

      const accounts = await Promise.race([connectPromise, timeoutPromise]);

      if (accounts && accounts.length > 0) {
        setAccount(accounts[0]);
        setIsConnected(true);
        setResult(`✅ Connected: ${accounts[0].slice(0, 6)}...${accounts[0].slice(-4)}`);
      }
    } catch (error) {
      console.error("Connect error:", error);
      if (error.code === 4001) {
        setResult("❌ Connection rejected");
      } else if (error.message === "Connection timeout") {
        setResult("❌ Connection timeout. Try again.");
      } else {
        setResult(`❌ ${error.message}`);
      }
    }
  }

  async function getContract() {
    if (!contractAddress) throw new Error("Contract not deployed");
    if (!window.ethereum) throw new Error("MetaMask not available");

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    
    return new ethers.Contract(
      contractAddress,
      CONTRACT_ABI_STRING,
      signer
    );
  }

  async function addCertificate() {
    try {
      if (!contractAddress) {
        setResult("❌ Contract not deployed");
        return;
      }

      if (!hash.trim()) {
        alert("Enter a hash");
        return;
      }

      if (!isConnected) {
        alert("Connect wallet first");
        return;
      }

      setLoading(true);
      setResult("⏳ Sending...");

      const contract = await getContract();
      const tx = await contract.addCertificate(hash);
      
      setResult("⏳ Confirming...");
      await tx.wait();
      
      setResult(`✅ Added: ${hash}`);
      setHash("");
    } catch (error) {
      console.error("Add error:", error);
      setResult(`❌ ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  async function verifyCertificate() {
    try {
      if (!contractAddress) {
        setResult("❌ Contract not deployed");
        return;
      }

      if (!hash.trim()) {
        alert("Enter a hash");
        return;
      }

      setLoading(true);
      setResult("⏳ Checking...");

      const contract = await getContract();
      const exists = await contract.verifyCertificate(hash);

      setResult(exists ? `✅ VALID` : `❌ NOT FOUND`);
    } catch (error) {
      console.error("Verify error:", error);
      setResult(`❌ ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1 style={{ color: "#2c3e50" }}>🔗 Certificate Verification</h1>
      <p style={{ color: "#7f8c8d" }}>Powered by Solidity & Hardhat</p>

      {contractAddress && (
        <p style={{ color: "#27ae60", fontSize: "12px" }}>
          ✅ {contractAddress.slice(0, 8)}...
        </p>
      )}

      <button
        onClick={connectWallet}
        disabled={loading}
        style={{
          padding: "12px 24px",
          marginBottom: "30px",
          backgroundColor: isConnected ? "#27ae60" : "#3498db",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
          opacity: loading ? 0.6 : 1,
        }}
      >
        {isConnected ? "✅ Connected" : "Connect Wallet"}
      </button>

      <br />

      <input
        type="text"
        placeholder="Enter hash"
        value={hash}
        onChange={(e) => setHash(e.target.value)}
        disabled={loading}
        style={{
          padding: "12px",
          width: "350px",
          marginTop: "20px",
          border: "2px solid #bdc3c7",
          borderRadius: "5px",
        }}
      />

      <br />
      <br />

      <button
        onClick={verifyCertificate}
        disabled={loading}
        style={{
          padding: "12px 24px",
          marginRight: "10px",
          backgroundColor: "#3498db",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        🔍 Verify
      </button>

      <button
        onClick={addCertificate}
        disabled={loading}
        style={{
          padding: "12px 24px",
          backgroundColor: "#27ae60",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        ➕ Add
      </button>

      <h3 style={{ marginTop: "40px", color: "#2c3e50", minHeight: "40px" }}>
        {result}
      </h3>
    </div>
  );
}

export default App;