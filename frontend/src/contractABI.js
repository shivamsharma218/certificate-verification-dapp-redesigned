// Complete Contract ABI for CertificateVerification
// This is the single source of truth for the contract interface

export const CONTRACT_ABI = [
  {
    type: "function",
    name: "addCertificate",
    inputs: [
      {
        name: "_hash",
        type: "string",
      },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "verifyCertificate",
    inputs: [
      {
        name: "_hash",
        type: "string",
      },
    ],
    outputs: [
      {
        name: "",
        type: "bool",
      },
    ],
    stateMutability: "view",
  },
  {
    type: "event",
    name: "CertificateAdded",
    inputs: [
      {
        name: "certificateHash",
        type: "string",
        indexed: false,
      },
      {
        name: "addedBy",
        type: "address",
        indexed: false,
      },
    ],
  },
];

// Simple string format ABI for quick reference
export const CONTRACT_ABI_STRING = [
  "function addCertificate(string memory _hash) public",
  "function verifyCertificate(string memory _hash) public view returns(bool)",
  "event CertificateAdded(string certificateHash, address addedBy)",
];
