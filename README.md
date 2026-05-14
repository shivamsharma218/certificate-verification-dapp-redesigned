<<<<<<< HEAD
<<<<<<< HEAD
# 🔗 Certificate Verification DApp

A beginner-friendly blockchain application built with **Solidity**, **Hardhat**, **React**, and **ethers.js v6**.

## What It Does

- **Add Certificate**: Store certificate hashes on a local blockchain
- **Verify Certificate**: Instantly check if a certificate hash is valid
- **MetaMask Integration**: Sign transactions with your wallet
- **Local Development**: Everything runs on your computer

## Quick Start

### 1. Install Dependencies
```bash
npm install
cd frontend && npm install && cd ..
```

### 2. Start Hardhat Blockchain
```bash
npx hardhat node
```

### 3. Deploy Contract (New Terminal)
```bash
npx hardhat run scripts/deploy.js --network localhost
```

### 4. Configure MetaMask
- Network: Hardhat Local
- RPC: http://127.0.0.1:8545
- Chain ID: 31337

### 5. Start Frontend (New Terminal)
```bash
cd frontend && npm run dev
```

### 6. Open Browser
Visit: http://localhost:5173/

---

## 📁 Project Structure

```
cert-verification-dapp/
├── contracts/Certificate.sol        # Smart contract
├── scripts/deploy.js               # Deployment script
├── hardhat.config.js               # Hardhat config
├── frontend/                        # React + Vite app
│   ├── src/
│   │   ├── App.jsx                 # Main UI
│   │   ├── contractABI.js          # Contract interface
│   │   └── contractAddress.json    # Auto-generated after deploy
│   └── package.json
└── package.json
```

---

## 📖 Full Setup Guide

See **[CONTRACT_DEPLOYMENT.md](./CONTRACT_DEPLOYMENT.md)** for:
- Detailed step-by-step instructions
- What each command does
- How to test the app
- Troubleshooting tips
- Advanced next steps

---

## 🔧 Tech Stack

- **Smart Contract**: Solidity 0.8.20
- **Local Blockchain**: Hardhat (simulates Ethereum)
- **Frontend**: React 19 + Vite
- **Web3 Library**: ethers.js v6
- **Wallet**: MetaMask

---

## 🚀 Key Features

✅ Automatic contract address saving  
✅ Dynamic address loading in frontend  
✅ Transaction status updates  
✅ Error handling  
✅ Clean, beginner-friendly code  

---

## 📞 Common Commands

```bash
# Compile contract
npx hardhat compile

# Start local blockchain
npx hardhat node

# Deploy contract
npx hardhat run scripts/deploy.js --network localhost

# Run tests (if added)
npx hardhat test

# Start frontend
cd frontend && npm run dev
```

---

## ⚠️ Important Notes

- **Hardhat node resets on restart** → Contract address changes (normal!)
- **Deploy script auto-saves address** → Frontend loads it automatically
- **Keep Hardhat terminal open** while testing
- **MetaMask must be on "Hardhat Local" network**

---

## 🎓 Learning Resources

1. Read the contract: `contracts/Certificate.sol`
2. Understand deployment: `scripts/deploy.js`
3. Explore frontend: `frontend/src/App.jsx`
4. Check ABI: `frontend/src/contractABI.js`

---

**Happy blockchain building! 🚀**
=======
# certificate-verification-dapp
>>>>>>> 9ccdfbf9104462058c6130ab3cf8fc951541a23d
=======
# certificate-verification-dapp-redesigned
>>>>>>> 7f9dd1a0bd534a73aab03042c1c5c39fc482351e
