const crypto = require('crypto');

// Генерація ключів
const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
});

class DocumentSystem {
    constructor() {
        this.publicKey = publicKey;
        this.privateKey = privateKey;
    }

    signDocument(document) {
        const signer = crypto.createSign('sha256');
        signer.update(document);
        return signer.sign(this.privateKey, 'hex');
    }

    verifyDocument(document, signature) {
        const verifier = crypto.createVerify('sha256');
        verifier.update(document);
        return verifier.verify(this.publicKey, signature, 'hex');
    }
}

const docSystem = new DocumentSystem();
const originalDoc = "DOC_ID:12345\nCONTENT:Contract for 100 BTC";
const fakeSignature = "a1b2c3d4e5f6"; // Підроблений підпис

// Випадок A: справжній документ
const signature = docSystem.signDocument(originalDoc);
console.log("=== Випадок A: Справжній документ ===");
console.log("Документ:", originalDoc);
console.log("Підпис:", signature.substring(0, 50) + "...");
console.log("Перевірка:", docSystem.verifyDocument(originalDoc, signature));

// Випадок B: документ змінено
const modifiedDoc = "DOC_ID:12345\nCONTENT:Contract for 1000 BTC";
console.log("\n=== Випадок B: Документ змінено ===");
console.log("Документ:", modifiedDoc);
console.log("Перевірка:", docSystem.verifyDocument(modifiedDoc, signature));

// Випадок C: підпис підмінено
console.log("\n=== Випадок C: Підпис підмінено ===");
console.log("Документ:", originalDoc);
console.log("Підпис:", fakeSignature);
console.log("Перевірка:", docSystem.verifyDocument(originalDoc, fakeSignature));