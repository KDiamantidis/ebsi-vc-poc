const nacl = require('tweetnacl');
const SECRET_KEY_HEX = '9c898ee23cf59cf0c22c690a26db68d98ec7924543492b97d7a275eb40177482a31b1e5c2b41a9de8a103f01686a6f7469f2d84f2ba3a0462e103339015ce02c';
const ISSUER_DID = 'did:ebsi:za31b1e5c2b41a9de8a103f01686a6f74';
const credential = {
  "@context": ["https://www.w3.org/2018/credentials/v1"],
  "id": "http://university.gr/credentials/degree/2026/001",
  "type": ["VerifiableCredential", "UniversityDegreeCredential"],
  "issuer": ISSUER_DID,
  "issuanceDate": "2026-02-28T18:00:00Z",
  "credentialSubject": {
    "id": "did:ebsi:student_wallet_address_xyz",
    "name": "Alexandros Papadopoulos",
    "degree": "BSc in Computer Science",
    "grade": "8.5"
  }
};

const message = JSON.stringify(credential);
const messageUint8 = Buffer.from(message);
const secretKeyUint8 = Uint8Array.from(Buffer.from(SECRET_KEY_HEX, 'hex'));
const signature = nacl.sign.detached(messageUint8, secretKeyUint8);
const verifiableCredential = {
  ...credential,
  "proof": {
    "type": "Ed25519Signature2018",
    "created": new Date().toISOString(),
    "proofPurpose": "assertionMethod",
    "verificationMethod": `${ISSUER_DID}#key-1`,
    "signatureValue": Buffer.from(signature).toString('base64')
  }
};

console.log('--- Verifiable Credential (Degree) Issued ---');
console.log(JSON.stringify(verifiableCredential, null, 2));