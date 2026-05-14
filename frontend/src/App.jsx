import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { CONTRACT_ABI_STRING } from "./contractABI";
import "./App.css";

function App() {
  const [addHash, setAddHash] = useState("");
  const [addStudent, setAddStudent] = useState("");
  const [addCourse, setAddCourse] = useState("");
  const [verifyHash, setVerifyHash] = useState("");
  
  const [contractAddress, setContractAddress] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [account, setAccount] = useState("");
  
  const [addResult, setAddResult] = useState("");
  const [verifyResult, setVerifyResult] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");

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
    let attempts = 0;
    while (!window.ethereum && attempts < 10) {
      await new Promise(resolve => setTimeout(resolve, 100));
      attempts++;
    }

    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_accounts",
        });
        
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          setIsConnected(true);
        }

        window.ethereum.on("accountsChanged", (accs) => {
          if (accs.length > 0) {
            setAccount(accs[0]);
            setIsConnected(true);
          } else {
            setIsConnected(false);
            setAccount("");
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
        setStatusMessage("❌ MetaMask not found. Install it!");
        return;
      }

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
        setStatusMessage("");
      }
    } catch (error) {
      console.error("Connect error:", error);
      if (error.code === 4001) {
        setStatusMessage("❌ Connection rejected");
      } else if (error.message === "Connection timeout") {
        setStatusMessage("❌ Connection timeout. Try again.");
      } else {
        setStatusMessage(`❌ ${error.message}`);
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
        setAddResult("❌ Contract not deployed");
        return;
      }

      if (!addHash.trim()) {
        setStatusMessage("⚠️ Please enter certificate hash");
        return;
      }

      if (!isConnected) {
        setStatusMessage("⚠️ Connect wallet first");
        return;
      }

      setLoading(true);
      setStatusMessage("⏳ Sending transaction...");

      const contract = await getContract();
      const tx = await contract.addCertificate(addHash);
      
      setStatusMessage("⏳ Confirming...");
      await tx.wait();
      
      // Store certificate metadata in localStorage
      const certificates = JSON.parse(localStorage.getItem("certificates")) || {};
      certificates[addHash] = {
        studentName: addStudent || "Certificate Holder",
        course: addCourse || "Course",
        timestamp: new Date().toISOString(),
      };
      localStorage.setItem("certificates", JSON.stringify(certificates));
      
      setAddResult("✅ Certificate Added Successfully!");
      setAddHash("");
      setAddStudent("");
      setAddCourse("");
    } catch (error) {
      console.error("Add error:", error);
      setAddResult(`❌ ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  async function verifyCertificate() {
    try {
      if (!contractAddress) {
        setStatusMessage("❌ Contract not deployed");
        return;
      }

      if (!verifyHash.trim()) {
        setStatusMessage("⚠️ Please enter certificate hash");
        return;
      }

      setLoading(true);
      setStatusMessage("⏳ Verifying...");

      const contract = await getContract();
      const exists = await contract.verifyCertificate(verifyHash);

      if (exists) {
        // Retrieve certificate metadata from localStorage
        const certificates = JSON.parse(localStorage.getItem("certificates")) || {};
        const certData = certificates[verifyHash];
        
        setVerifyResult({
          valid: true,
          hash: verifyHash,
          studentName: certData?.studentName || "Certificate Holder",
          course: certData?.course || "Course",
          timestamp: certData?.timestamp ? new Date(certData.timestamp).toLocaleString() : new Date().toLocaleString(),
        });
      } else {
        setVerifyResult({
          valid: false,
          hash: verifyHash,
        });
      }
      setStatusMessage("");
    } catch (error) {
      console.error("Verify error:", error);
      setStatusMessage(`❌ ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-container">
      <div className="header">
        <div className="logo-badge">🔐</div>
        <h1 className="title">Certificate Verification DApp</h1>
        <p className="subtitle">Blockchain-based Certificate Verification System</p>
        <div className="underline"></div>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">🔒</div>
          <h3 className="feature-title">Secure</h3>
          <p className="feature-desc">Powered by Blockchain</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">✓</div>
          <h3 className="feature-title">Tamper Proof</h3>
          <p className="feature-desc">Immutable & Transparent</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">✔</div>
          <h3 className="feature-title">Verifiable</h3>
          <p className="feature-desc">Anyone can Verify</p>
        </div>
      </div>

      <div className="connect-wallet-section">
        <button
          onClick={connectWallet}
          disabled={loading}
          className={`connect-btn ${isConnected ? "connected" : ""}`}
        >
          {isConnected ? "✅ Connected" : "🔌 Connect Wallet"}
        </button>
      </div>

      {isConnected && account && (
        <div className="address-display">
          Connected: <strong>{account.slice(0, 6)}...{account.slice(-4)}</strong>
        </div>
      )}

      {statusMessage && (
        <div className={`status-message ${statusMessage.includes("⏳") ? "status-loading" : statusMessage.includes("❌") ? "status-error" : "status-success"}`}>
          {statusMessage}
        </div>
      )}

      <div className="main-content">
        {/* Add Certificate Card */}
        <div className="card">
          <div className="card-title">
            <span className="card-title-icon">📝</span>
            Add Certificate
          </div>

          <div className="info-box">
            <span>ℹ️</span>
            <span>Only contract owner can add new certificates.</span>
          </div>

          <div className="form-group">
            <label className="form-label">Certificate Hash</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter certificate hash (e.g., abc123...)"
              value={addHash}
              onChange={(e) => setAddHash(e.target.value)}
              disabled={loading || !isConnected}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Student Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter student name"
              value={addStudent}
              onChange={(e) => setAddStudent(e.target.value)}
              disabled={loading || !isConnected}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Course Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter course name"
              value={addCourse}
              onChange={(e) => setAddCourse(e.target.value)}
              disabled={loading || !isConnected}
            />
          </div>

          <button
            onClick={addCertificate}
            disabled={loading || !isConnected}
            className="btn btn-success"
          >
            ➕ Add Certificate
          </button>

          {addResult && (
            <div className={`status-message ${addResult.includes("✅") ? "status-success" : "status-error"}`} style={{ marginTop: "15px" }}>
              {addResult}
            </div>
          )}
        </div>

        {/* Verify Certificate Card */}
        <div className="card">
          <div className="card-title">
            <span className="card-title-icon">🔍</span>
            Verify Certificate
          </div>

          <div className="form-group">
            <label className="form-label">Certificate Hash</label>
            <input
              type="text"
              className="form-input"
              placeholder="abc123"
              value={verifyHash}
              onChange={(e) => setVerifyHash(e.target.value)}
              disabled={loading}
            />
          </div>

          <button
            onClick={verifyCertificate}
            disabled={loading}
            className="btn btn-primary"
          >
            ✓ Verify Certificate
          </button>

          {verifyResult && (
            <div className={`result-section show ${verifyResult.valid ? "" : "error"}`}>
              <div className="result-title">
                <span>{verifyResult.valid ? "✓" : "✗"}</span>
                Verification Result
              </div>
              <div className="result-content">
                {verifyResult.valid ? (
                  <>
                    <div style={{ fontSize: "16px", fontWeight: "600", color: "#10b981", marginBottom: "12px" }}>
                      ✅ VALID CERTIFICATE
                    </div>
                    <div className="result-item">
                      <span className="result-label">Student Name</span>
                      <span className="result-value">{verifyResult.studentName}</span>
                    </div>
                    <div className="result-item">
                      <span className="result-label">Course</span>
                      <span className="result-value">{verifyResult.course}</span>
                    </div>
                    <div className="result-item">
                      <span className="result-label">Verified on</span>
                      <span className="result-value">{verifyResult.timestamp}</span>
                    </div>
                  </>
                ) : (
                  <div style={{ fontSize: "14px", color: "#ef4444" }}>
                    ❌ Certificate not found in the system
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {contractAddress && (
        <div style={{ textAlign: "center", marginTop: "30px", fontSize: "12px", color: "#a0a0a0" }}>
          <strong>Contract Address:</strong> {contractAddress.slice(0, 10)}...{contractAddress.slice(-8)}
        </div>
      )}
    </div>
  );
}

export default App;