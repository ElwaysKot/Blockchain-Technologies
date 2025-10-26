const crypto = require('crypto');

function generateRandomString(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

function calculateHash(input) {
    return crypto.createHash('sha256').update(input).digest('hex');
}

// Генеруємо випадковий рядок
const originalString = generateRandomString(16);
const hash1 = calculateHash(originalString);

// Змінюємо один символ
const modifiedString = originalString.substring(0, 15) + 'X';
const hash2 = calculateHash(modifiedString);

// Рахуємо різницю
let difference = 0;
for (let i = 0; i < hash1.length; i++) {
    if (hash1[i] !== hash2[i]) difference++;
}

console.log("Оригінальний рядок:", originalString);
console.log("Змінений рядок:   ", modifiedString);
console.log("Хеш оригіналу:   ", hash1);
console.log("Хеш зміненого:   ", hash2);
console.log("Різних символів у хешах:", difference + "/" + hash1.length);

console.log("\nКоментар:");
console.log("Ефект лавини критичний для блокчейну, оскільки:");
console.log("- Забезпечує захист від змін у даних");
console.log("- Навіть мінімальна зміна дає зовсім інший хеш");
console.log("- Ускладнює підбір колізій та маніпуляції з блоками");