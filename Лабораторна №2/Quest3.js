const crypto = require('crypto');

function calculateHash(input) {
    return crypto.createHash('sha256').update(input).digest('hex');
}

function findCollision(prefixLength) {
    const base = "student_test";
    const hashes = new Map();
    let attempts = 0;

    console.log(`Пошук колізії для префіксу ${prefixLength} символів...`);

    for (let nonce = 0; nonce < 1000000; nonce++) {
        attempts++;
        const input = base + nonce;
        const hash = calculateHash(input);
        const prefix = hash.substring(0, prefixLength);

        if (hashes.has(prefix)) {
            const existingInput = hashes.get(prefix);
            if (existingInput !== input) {
                return {
                    attempts,
                    input1: existingInput,
                    input2: input,
                    hash1: calculateHash(existingInput),
                    hash2: hash
                };
            }
        } else {
            hashes.set(prefix, input);
        }
    }
    return null;
}

for (let n = 1; n <= 5; n++) {
    console.log(`\n=== Префікс ${n} символів ===`);
    const result = findCollision(n);
    
    if (result) {
        console.log("Кількість спроб:", result.attempts);
        console.log("Рядок 1:", result.input1);
        console.log("Рядок 2:", result.input2);
        console.log("Хеш 1:", result.hash1);
        console.log("Хеш 2:", result.hash2);
    } else {
        console.log("Колізія не знайдена за 1,000,000 спроб");
    }
}