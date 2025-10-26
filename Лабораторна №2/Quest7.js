const crypto = require('crypto');

function calculateHash(data) {
    return crypto.createHash('sha256').update(data).digest('hex');
}

class MerkleTree {
    constructor(transactions) {
        this.transactions = transactions;
        this.leaves = transactions.map(tx => calculateHash(JSON.stringify(tx)));
        this.levels = this.buildTree(this.leaves);
    }

    buildTree(leaves) {
        let level = leaves;
        const levels = [level];

        while (level.length > 1) {
            const nextLevel = [];
            for (let i = 0; i < level.length; i += 2) {
                if (i + 1 < level.length) {
                    nextLevel.push(calculateHash(level[i] + level[i + 1]));
                } else {
                    nextLevel.push(level[i]);
                }
            }
            levels.push(nextLevel);
            level = nextLevel;
        }
        return levels;
    }

    getRoot() {
        return this.levels[this.levels.length - 1][0];
    }

    getProof(txIndex) {
        let index = txIndex;
        const proof = [];

        for (let i = 0; i < this.levels.length - 1; i++) {
            const level = this.levels[i];
            const isRightNode = index % 2;
            const pairIndex = isRightNode ? index - 1 : index + 1;

            if (pairIndex < level.length) {
                proof.push({
                    hash: level[pairIndex],
                    isLeft: !isRightNode
                });
            }

            index = Math.floor(index / 2);
        }

        return proof;
    }
}

function verifyProof(txHash, proof, merkleRoot) {
    let currentHash = txHash;

    for (const node of proof) {
        if (node.isLeft) {
            currentHash = calculateHash(node.hash + currentHash);
        } else {
            currentHash = calculateHash(currentHash + node.hash);
        }
    }

    return currentHash === merkleRoot;
}

// Демонстрація
console.log("=== Merkle Proof Verification ===");

const transactions = [
    { from: "Alice", to: "Bob", amount: 10 },
    { from: "Bob", to: "Charlie", amount: 5 },
    { from: "Charlie", to: "Dave", amount: 3 },
    { from: "Dave", to: "Eve", amount: 7 }
];

const merkleTree = new MerkleTree(transactions);
const merkleRoot = merkleTree.getRoot();

// Випадок 1: Транзакція існує в блоці
const txIndex = 1;
const txHash = merkleTree.leaves[txIndex];
const proof = merkleTree.getProof(txIndex);

console.log("\n1. Транзакція існує в блоці:");
console.log("Tx Hash:", txHash);
console.log("Proof:", proof.map(p => ({ hash: p.hash.substring(0, 16) + "...", isLeft: p.isLeft })));
console.log("Перевірка:", verifyProof(txHash, proof, merkleRoot));

// Випадок 2: Змінена транзакція
console.log("\n2. Змінена транзакція:");
const fakeTx = { from: "Hacker", to: "Hacker", amount: 1000 };
const fakeTxHash = calculateHash(JSON.stringify(fakeTx));
console.log("Fake Tx Hash:", fakeTxHash);
console.log("Перевірка:", verifyProof(fakeTxHash, proof, merkleRoot));

// Випадок 3: Підмінений proof
console.log("\n3. Підмінений proof:");
const fakeProof = [...proof];
fakeProof[0].hash = "a1b2c3d4e5f6"; // Підроблений хеш
console.log("Перевірка:", verifyProof(txHash, fakeProof, merkleRoot));

// Випадок 4: Транзакції немає в блоці
console.log("\n4. Транзакції немає в блоці:");
const nonExistentTx = { from: "Unknown", to: "Unknown", amount: 1 };
const nonExistentHash = calculateHash(JSON.stringify(nonExistentTx));
console.log("Non-existent Tx Hash:", nonExistentHash);
console.log("Перевірка:", verifyProof(nonExistentHash, proof, merkleRoot));