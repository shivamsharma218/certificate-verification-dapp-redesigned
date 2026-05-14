import { ethers } from "ethers";

const contractAddress = "0xe7f1725e7734ce288f8367e1bb143e90bb3f0512";
// example: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512

const ABI = [
  "function verifyCertificate(string memory _hash) public view returns (bool)"
];

export const getContract = async () => {
  if (!window.ethereum) {
    alert("Install MetaMask");
    return;
  }

  await window.ethereum.request({ method: "eth_requestAccounts" });

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();

  const contract = new ethers.Contract(contractAddress, ABI, signer);

  return contract;
};