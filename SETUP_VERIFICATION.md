# ✅ Setup Verification Checklist

Use this to verify everything is configured correctly.

## Files That Should Exist

- [x] `contracts/Certificate.sol` - Smart contract
- [x] `scripts/deploy.js` - Deployment script with auto-save
- [x] `hardhat.config.js` - Hardhat network config
- [x] `frontend/src/App.jsx` - Updated React component
- [x] `frontend/src/contractABI.js` - Centralized ABI
- [x] `frontend/src/main.jsx` - Entry point
- [x] `frontend/vite.config.js` - Vite config
- [x] `frontend/package.json` - React + ethers deps
- [ ] `frontend/src/contractAddress.json` - Created AFTER first deploy

## Dependencies Installed

Check by running:
```bash
npm list ethers hardhat
cd frontend && npm list react ethers && cd ..
```

Should show:
- ✅ ethers v6.x.x
- ✅ hardhat v2.x.x
- ✅ react v19.x.x
- ✅ vite v8.x.x

## Key Configuration Points

### hardhat.config.js
- ✅ Networks configured (localhost + hardhat)
- ✅ Solidity version 0.8.20
- ✅ Paths configured

### frontend/src/App.jsx
- ✅ Loads contract address from file
- ✅ Uses CONTRACT_ABI_STRING from contractABI.js
- ✅ Has error handling
- ✅ Shows wallet connection status
- ✅ Has status indicators (✅, ❌, ⏳)

### scripts/deploy.js
- ✅ Deploys contract
- ✅ Saves address to JSON file
- ✅ Prints success message

## Pre-Launch Checklist

Before running the app:

1. [ ] Run: `npm install` (root directory)
2. [ ] Run: `cd frontend && npm install && cd ..`
3. [ ] MetaMask installed in browser
4. [ ] Have the deployment guide open: `CONTRACT_DEPLOYMENT.md`

## Startup Procedure (Every Time)

1. [ ] **Terminal 1:** `npx hardhat node`
   - Wait for accounts to display
   - Keep this window open

2. [ ] **Terminal 2:** `npx hardhat run scripts/deploy.js --network localhost`
   - Should see: "✅ Contract deployed to: 0x..."
   - Should see: "✅ Contract address saved..."

3. [ ] **Terminal 3:** `cd frontend && npm run dev`
   - Should show: "Local: http://localhost:5173/"

4. [ ] Open browser at http://localhost:5173/
   - Should see title: "🔗 Certificate Verification DApp"
   - Should see contract address at bottom (green text)

## Test Workflow

1. [ ] Click "Connect Wallet"
   - MetaMask popup appears
   - Button changes to "✅ Wallet Connected"

2. [ ] Enter "test123" and click "Add Certificate"
   - MetaMask popup for transaction
   - Result: "✅ Certificate Added!"

3. [ ] Enter "test123" and click "Verify Certificate"
   - NO MetaMask popup (read-only)
   - Result: "✅ Certificate is VALID"

4. [ ] Enter "nonexistent" and click "Verify Certificate"
   - Result: "❌ Certificate NOT Found"

## If Something Goes Wrong

### Error: "Contract not deployed yet"
- [ ] Did you run the deploy script?
- [ ] Does `frontend/src/contractAddress.json` exist?
- [ ] Is it showing a valid contract address?

### Error: "Calling an account which is not a contract"
- [ ] Is the contract address in contractAddress.json correct?
- [ ] Did you restart Hardhat node? (If yes, redeploy)

### Error: MetaMask doesn't show "Hardhat Local"
- [ ] Is MetaMask set to the right network?
- [ ] Add it: Network name "Hardhat Local", RPC http://127.0.0.1:8545

### Error: No "Connect Wallet" popup
- [ ] Is MetaMask installed?
- [ ] Is it unlocked?
- [ ] Check browser console for errors (F12)

## Success! 🎉

If all tests pass, your DApp is working correctly!

Next steps:
- Read the smart contract: `contracts/Certificate.sol`
- Explore the frontend code: `frontend/src/App.jsx`
- Try adding more features to the contract
- Learn more about Solidity and blockchain development
