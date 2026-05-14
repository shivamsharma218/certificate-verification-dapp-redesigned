// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CertificateVerification {

    mapping(string => bool) public certificates;

    event CertificateAdded(
        string certificateHash,
        address addedBy
    );

    function addCertificate(
        string memory _hash
    ) public {

        certificates[_hash] = true;

        emit CertificateAdded(
            _hash,
            msg.sender
        );
    }

    function verifyCertificate(
        string memory _hash
    ) public view returns(bool) {

        return certificates[_hash];
    }
}