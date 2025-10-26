const crypto = require('crypto');

function calculateHash(data) {
    return crypto.createHash('sha256').update(data).digest('hex');
}

class MerkleTree {
    constructor(transactions) {
        this.transactions = transactions;
        this.levels = this.buildTree(transactions);
    }

    buildTree(transactions) {
        let level = transactions.map(tx => calculateHash(JSON.stringify(tx)));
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

    displayTree() {
        console.log("\nДерево Меркла:");
        this.levels.forEach((level, index) => {
            console.log(`Рівень ${index}:`);
            level.forEach(hash => console.log(`  ${hash.substring(0, 16)}...`));
        });
    }
}

class Block {
    constructor(index, transactions, previousHash = '') {
        this.index = index;
        this.timestamp = Date.now();
        this.transactions = transactions;
        this.previousHash = previousHash;
        this.merkleTree = new MerkleTree(transactions);
        this.merkleRoot = this.merkleTree.getRoot();
        this.hash = this.calculateHash();
    }

    calculateHash() {
        return calculateHash(
            this.index + this.timestamp + this.merkleRoot + this.previousHash
        );
    }
}

class Blockchain {
    constructor() {
        this.chain = [this.createGenesisBlock()];
    }

    createGenesisBlock() {
        return new Block(0, [{ from: "genesis", to: "genesis", amount: 0 }], "0");
    }

    addBlock(transactions) {
        const newBlock = new Block(
            this.chain.length,
            transactions,
            this.chain[this.chain.length - 1].hash
        );
        this.chain.push(newBlock);
        return newBlock;
    }

    isValid() {
        for (let i = 1; i < this.chain.length; i++) {
            const current = this.chain[i];
            const previous = this.chain[i - 1];

            if (current.hash !== current.calculateHash()) return false;
            if (current.previousHash !== previous.hash) return false;
        }
        return true;
    }
}

// Демонстрація
console.log("=== Блокчейн з Merkle Tree ===");

const blockchain = new Blockchain();

// Додаємо блок з транзакціями
const transactions = [
    { from: "Alice", to: "Bob", amount: 10 },
    { from: "Bob", to: "Charlie", amount: 5 },
    { from: "Charlie", to: "Dave", amount: 3 }
];

const block = blockchain.addBlock(transactions);

console.log("Транзакції в блоці:");
transactions.forEach((tx, i) => console.log(`  ${i + 1}. ${tx.from} -> ${tx.to}: ${tx.amount}`));

block.merkleTree.displayTree();
console.log("Merkle Root:", block.merkleRoot);
console.log("Хеш блоку:", block.hash);
console.log("Ланцюг валідний:", blockchain.isValid());

// Змінюємо транзакцію
console.log("\n=== Після зміни транзакції ===");
blockchain.chain[1].transactions[0].amount = 1000; // Змінюємо сумму
blockchain.chain[1].merkleTree = new MerkleTree(blockchain.chain[1].transactions);
blockchain.chain[1].merkleRoot = blockchain.chain[1].merkleTree.getRoot();
blockchain.chain[1].hash = blockchain.chain[1].calculateHash();

console.log("Новий Merkle Root:", blockchain.chain[1].merkleRoot);
console.log("Новий хеш блоку:", blockchain.chain[1].hash);
console.log("Ланцюг валідний:", blockchain.isValid());