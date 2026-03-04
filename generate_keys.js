const nacl = require('tweetnacl');
const toHex = (bytes) => Buffer.from(bytes).toString('hex');
console.log('--- Εκκίνηση Δημιουργίας Ed25519 Ζεύγους Κλειδιών ---');
const keyPair = nacl.sign.keyPair();
const publicKeyHex = toHex(keyPair.publicKey);
const secretKeyHex = toHex(keyPair.secretKey);

console.log('\n✅ Επιτυχής Δημιουργία Κλειδιών');
console.log('--------------------------------------------------');
console.log('🔑 Public Key:', publicKeyHex);
console.log('🔒 Secret Key:', secretKeyHex);

module.exports = {
  publicKey: publicKeyHex,
  secretKey: secretKeyHex
};