const fs = require("fs");
const path = require("path");

async function main() {

  const Certificate = await ethers.getContractFactory(
    "CertificateVerification"
  );

  const certificate = await Certificate.deploy();

  await certificate.waitForDeployment();

  const contractAddress = await certificate.getAddress();

  console.log(
    "✅ Contract deployed to:",
    contractAddress
  );

  // Save address to file so frontend can read it
  const deploymentData = {
    contractAddress: contractAddress,
    timestamp: new Date().toISOString(),
    network: "localhost",
  };

  const contractAddressPath = path.join(
    __dirname,
    "../frontend/src/contractAddress.json"
  );

  fs.writeFileSync(
    contractAddressPath,
    JSON.stringify(deploymentData, null, 2)
  );

  console.log(
    "✅ Contract address saved to frontend/src/contractAddress.json"
  );
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });