# 🔗 Certificate Verification DApp - Complete Setup Guide for Beginners

## What Is This Project?

A simple blockchain application where you can:
1. **Add Certificate** - Store a certificate hash on blockchain (costs gas)
2. **Verify Certificate** - Check if a hash exists on blockchain (free, read-only)

Everything is stored permanently on the Hardhat blockchain running on your computer.

---

## 📋 Prerequisites (MUST INSTALL FIRST)

### 1. Node.js
Download and install from: https://nodejs.org/ (LTS version)

**Verify installation:**
```bash
node --version
npm --version
```

### 2. MetaMask Browser Extension
Download from: https://metamask.io/download/

**After installing:**
- Open MetaMask
- Create a wallet (or import existing)
- You don't need mainnet funds for localhost testing

---

## 🚀 Complete Step-by-Step Setup

### Step 1: Navigate to Project
```bash
cd C:\Users\Guest User\.vscode-shared\cert-verification-dapp
```

### Step 2: Install Root Dependencies (Hardhat, Solidity compiler)
```bash
npm install
```

**What this does:** Installs Hardhat, ethers, and Solidity compiler so you can write and deploy smart contracts.

### Step 3: Install Frontend Dependencies (React, Vite)
```bash
cd frontend
npm install
cd ..
```

**What this does:** Installs React, Vite (fast bundler), and ethers in the frontend folder.

### Step 4: Start Hardhat Local Blockchain
**OPEN A NEW TERMINAL WINDOW** and run:
```bash
npx hardhat node
```

**Expected output:**
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Accounts (10 wallets with free test ETH):
Account #0: 0x1234... (account index 0)
Account #1: 0x5678... (account index 1)
...
```

**⚠️ IMPORTANT: Keep this terminal open while testing**

---

### Step 5: Deploy Smart Contract (NEW TERMINAL)

**In a DIFFERENT terminal window**, from the project root run:
```bash
npx hardhat run scripts/deploy.js --network localhost
```

**Expected output:**
```
✅ Contract deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
✅ Contract address saved to frontend/src/contractAddress.json
```

**What happened:**
- Smart contract compiled (Solidity → bytecode)
- Contract deployed to Hardhat blockchain
- Contract address automatically saved to `frontend/src/contractAddress.json`
- Frontend will automatically load this address

### Step 6: Configure MetaMask for Localhost

**IMPORTANT: Do this ONCE**

1. Open MetaMask
2. Click network dropdown (top left) → "Add a custom network"
3. Fill in:
   - **Network name:** Hardhat Local
   - **RPC URL:** http://127.0.0.1:8545
   - **Chain ID:** 31337
   - **Currency symbol:** ETH
   - **Block explorer:** (leave empty)
4. Click "Save"

**Now MetaMask is connected to your local blockchain**

### Step 7: Import Test Account into MetaMask

From Hardhat terminal output, you should see account #0 private key.

1. In MetaMask, click account icon → "Import Account"
2. Paste the private key from Hardhat output
3. Click "Import"

**Now you have 10000 test ETH to spend!**

### Step 8: Start React Frontend (NEW TERMINAL)

From project root, run:
```bash
cd frontend
npm run dev
```

**Expected output:**
```
  VITE v5.0.0  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Step 9: Open in Browser
Click or copy: http://localhost:5173/

You should see:
```
🔗 Certificate Verification DApp
Powered by Solidity & Hardhat
```

---

## ✅ Test the Application

### Test 1: Connect Wallet
1. Click **"Connect Wallet"** button
2. MetaMask popup appears → Click "Next" → "Connect"
3. Button changes to **"✅ Wallet Connected"**

### Test 2: Add a Certificate
1. Enter a certificate hash in the input box, e.g., `cert123`
2. Click **"➕ Add Certificate"**
3. MetaMask popup appears
4. Check the transaction details
5. Click **"Confirm"**
6. Wait for confirmation
7. Result: `✅ Certificate Added! Hash: cert123`

### Test 3: Verify Certificate
1. Enter same hash: `cert123`
2. Click **"🔍 Verify Certificate"**
3. **NO MetaMask popup** (this is a read-only operation, costs no gas)
4. Result: `✅ Certificate is VALID`

### Test 4: Verify Non-existent Certificate
1. Enter a new hash: `cert999`
2. Click **"🔍 Verify Certificate"**
3. Result: `❌ Certificate NOT Found`

---

## 🔄 After Restarting Hardhat Node

**When you restart the Hardhat node:**

1. **Blockchain resets** (all data gone) - This is normal!
2. **New contract address generated** - Also normal!
3. **Do these steps again:**

```bash
# Terminal 1: Start Hardhat
npx hardhat node

# Terminal 2: Deploy contract
npx hardhat run scripts/deploy.js --network localhost

# Terminal 3: Start frontend
cd frontend && npm run dev
```

**The frontend automatically loads the new contract address from `contractAddress.json`**

---

## 📁 Project File Explanation

```
cert-verification-dapp/
├── contracts/
│   └── Certificate.sol          ← Smart contract code (Solidity)
├── scripts/
│   └── deploy.js               ← Deployment script (runs contract on blockchain)
├── hardhat.config.js           ← Hardhat configuration
├── frontend/
│   └── src/
│       ├── App.jsx             ← Main React component (UI)
│       ├── contractABI.js      ← Contract interface definition
│       ├── contractAddress.json ← Auto-generated after deploy
│       └── main.jsx            ← Entry point
└── package.json                ← Dependencies
```

---

## 🔧 Troubleshooting

### Problem: "Contract not deployed"
**Solution:**
```bash
npx hardhat run scripts/deploy.js --network localhost
```

### Problem: MetaMask shows "Network not recognized"
**Solution:**
- Check MetaMask network is set to "Hardhat Local"
- Chain ID should be 31337
- RPC URL should be http://127.0.0.1:8545

### Problem: "Calling an account which is not a contract"
**Solution:**
- Contract address in `contractAddress.json` is stale
- Restart Hardhat node and redeploy:
```bash
npx hardhat run scripts/deploy.js --network localhost
```

### Problem: Frontend shows "Contract not deployed yet"
**Solution:**
- Check if `frontend/src/contractAddress.json` exists
- If not, run deploy script
- Refresh browser page (Ctrl+R)

### Problem: "Insufficient funds for gas"
**Solution:**
- You're using wrong account in MetaMask
- Import private key from Hardhat output into MetaMask
- Or click "Use default wallet" in Hardhat

---

## 📚 Understanding the Code

### Smart Contract (Solidity)
```solidity
mapping(string => bool) certificates;  // Stores certificate hashes

function addCertificate(string _hash) {
  certificates[_hash] = true;  // Saves hash to blockchain
}

function verifyCertificate(string _hash) returns (bool) {
  return certificates[_hash];  // Returns true if hash exists
}
```

### Frontend (React + ethers.js)
```javascript
// Connect to wallet
await window.ethereum.request({ method: "eth_requestAccounts" });

// Create contract connection
const contract = new ethers.Contract(address, ABI, signer);

// Send transaction (costs gas)
await contract.addCertificate("hash123");

// Read-only call (free)
const exists = await contract.verifyCertificate("hash123");
```

---

## 🎯 Next Steps (Advanced)

1. **Add more functions to contract** (e.g., removeCertificate, getCertificateList)
2. **Store certificate metadata** (date, issuer, student name)
3. **Deploy to testnet** (Sepolia, Goerli)
4. **Add tests** with Hardhat
5. **Improve UI** with better styling

---

## 📞 Quick Reference

| Action | Command |
|--------|---------|
| Start blockchain | `npx hardhat node` |
| Deploy contract | `npx hardhat run scripts/deploy.js --network localhost` |
| Start frontend | `cd frontend && npm run dev` |
| Compile contract | `npx hardhat compile` |
| Run tests | `npx hardhat test` |
| Clean build files | `npx hardhat clean` |

---

**Happy building! 🚀**
