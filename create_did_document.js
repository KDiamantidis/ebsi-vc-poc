const bs58 = require('bs58').default;
const PUBLIC_KEY_HEX = 'a31b1e5c2b41a9de8a103f01686a6f7469f2d84f2ba3a0462e103339015ce02c'; 
const hexToUint8 = (hex) => Uint8Array.from(Buffer.from(hex, 'hex'));
const myDID = `did:ebsi:za31b1e5c2b41a9de8a103f01686a6f74`;
const didDocument = {
  "@context": [
    "https://www.w3.org/ns/did/v1",
    "https://w3id.org/security/suites/ed25519-2018/v1"
  ],
  "id": myDID,
  "verificationMethod": [{
    "id": `${myDID}#key-1`,
    "type": "Ed25519VerificationKey2018",
    "controller": myDID,
    "publicKeyBase58": bs58.encode(hexToUint8(PUBLIC_KEY_HEX))
  }],
  "authentication": [`${myDID}#key-1`],
  "assertionMethod": [`${myDID}#key-1`] 
};

console.log('--- Generated DID Document ---');
console.log(JSON.stringify(didDocument, null, 2));