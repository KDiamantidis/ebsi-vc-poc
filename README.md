# EBSI Verifiable Credentials Issuer - DUTH PoC 🎓

This project is a Proof-of-Concept (PoC) application for issuing digital diplomas for the **Democritus University of Thrace (DUTH)**, following the **EBSI (European Blockchain Services Infrastructure)** framework.

## 🚀 Features
- **Credential Issuance**: Generate Verifiable Credentials in JSON-LD format.
- **Digital Signatures**: Implementation of Ed25519 cryptography to ensure data authenticity and integrity.
- **Dockerized Environment**: Fully containerized using Docker for seamless deployment.
- **Standard Compliance**: Aligned with W3C Verifiable Credentials Data Model.

## 🛠️ Tech Stack
- **Node.js**: Backend API server.
- **Docker**: For environment isolation and scalability.
- **tweetnacl**: For Ed25519 cryptographic signatures.
- **HTML5/JavaScript**: Frontend interface for diploma data entry.

## 📦 Installation & Usage

1. **Build the Docker Image:**
   ```bash
   docker build -t duth-ebsi-api .
2. **Run the Container:**
    ```bash
    docker run --rm -p 3000:3000 duth-ebsi-api
3. **Access the App:**
    Open your browser at http://localhost:3000
## 🛡️ Privacy & Security
This implementation follows Self-Sovereign Identity (SSI) principles. No personal data is stored on the blockchain; only the Issuer's Decentralized Identifier (DID) and the cryptographic proof are used, ensuring full GDPR compliance.