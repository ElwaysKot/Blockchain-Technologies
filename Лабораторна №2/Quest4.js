const crypto = require('crypto');

// Генерація пари ключів
const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
});

const message = "Hello Blockchain World!";
const modifiedMessage = "Hello Blockchain Hacked!";

// Підпис
const signer = crypto.createSign('sha256');
signer.update(message);
const signature = signer.sign(privateKey, 'hex');

// Перевірка підпису
const verifier = crypto.createVerify('sha256');
verifier.update(message);
const isValid = verifier.verify(publicKey, signature, 'hex');

// Перевірка зміненого повідомлення
const verifier2 = crypto.createVerify('sha256');
verifier2.update(modifiedMessage);
const isValidModified = verifier2.verify(publicKey, signature, 'hex');

console.log("Публічний ключ (скорочено):", publicKey.export({ type: 'spki', format: 'pem' }).substring(0, 100) + "...");
console.log("Повідомлення:", message);
console.log("Підпис (hex):", signature.substring(0, 100) + "...");
console.log("Перевірка оригіналу:", isValid);
console.log("Перевірка зміненого:", isValidModified);

console.log("\nПояснення:");
console.log("Приватний ключ ніколи не передається, оскільки:");
console.log("- Він доводить власність без розкриття секрету");
console.log("- Захищає від крадіжки коштів/даних");
console.log("- Дозволяє доводити авторство без компрометації");