const express = require('express');
const nacl = require('tweetnacl');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const seed = new Uint8Array([
    163, 27, 30, 92, 12, 45, 168, 23, 154, 31, 182, 123, 44, 182, 123, 44,
    163, 27, 30, 92, 12, 45, 168, 23, 154, 31, 182, 123, 44, 182, 123, 44
]);
const keyPair = nacl.sign.keyPair.fromSeed(seed);
const secretKey = keyPair.secretKey;

app.post('/issue-degree', (req, res) => {
    try {
        const { studentName, grade } = req.body;
        
        const credential = {
            issuer: "did:ebsi:duth:kavala",
            issuanceDate: new Date().toISOString(),
            credentialSubject: {
                name: studentName,
                degree: "Πτυχίο Πληροφορικής",
                grade: grade
            }
        };

        const message = Buffer.from(JSON.stringify(credential));
        const signature = nacl.sign.detached(new Uint8Array(message), secretKey);
        
        credential.proof = {
            type: "Ed25519Signature2020",
            proofPurpose: "assertionMethod",
            verificationMethod: "did:ebsi:duth:kavala#key-1",
            signatureValue: Buffer.from(signature).toString('base64')
        };

        res.json(credential);
        
    } catch (error) {
        console.error("SERVER ERROR:", error);
        res.status(500).json({ error: "Αποτυχία έκδοσης" });
    }
});

app.listen(3000, () => console.log('🚀 DUTH EBSI API running on port 3000'));