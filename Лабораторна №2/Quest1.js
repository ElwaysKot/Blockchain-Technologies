const crypto = require('crypto');

function calculateHashes(input) {
    const sha256 = crypto.createHash('sha256').update(input).digest('hex');
    const sha3 = crypto.createHash('sha3-256').update(input).digest('hex');
    return { sha256, sha3 };
}

// Отримуємо рядок від користувача
const input = process.argv[2] || "Hello Blockchain";
const hashes = calculateHashes(input);

console.log("Вхідний рядок:", input);
console.log("SHA-256:", hashes.sha256);
console.log("SHA-3-256:", hashes.sha3);
console.log("Довжина SHA-256:", hashes.sha256.length, "символів");
console.log("Довжина SHA-3-256:", hashes.sha3.length, "символів");

console.log("\nВисновок:");
console.log("- SHA-256: швидший, використовується в Bitcoin");
console.log("- SHA-3-256: надійніший, стійкіший до криптоаналізу");