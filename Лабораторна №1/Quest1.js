const crypto = require('crypto');

class Block {
    constructor(index, data, previousHash = '') {
        this.index = index;
        this.timestamp = Date.now();
        this.data = data;
        this.previousHash = previousHash;
        this.nonce = 0;
        this.hash = this.calculateHash();
    }

    calculateHash() {
        return crypto
            .createHash('sha256')
            .update(this.index + this.timestamp + this.data + this.previousHash + this.nonce)
            .digest('hex');
    }

    mineBlock(difficulty) {
        console.log(`Майнимо блок ${this.index}...`);
        
        while (this.hash.substring(0, difficulty) !== '0'.repeat(difficulty)) {
            this.nonce++;
            this.hash = this.calculateHash();
        }
        
        console.log(`Блок знайдено: ${this.hash}`);
    }
}

class Blockchain {
    constructor() {
        this.chain = [this.createFirstBlock()];
        this.difficulty = 3;
    }

    createFirstBlock() {
        return new Block(0, "Перший блок", "0");
    }

    getLastBlock() {
        return this.chain[this.chain.length - 1];
    }

    addBlock(data) {
        const newBlock = new Block(
            this.chain.length,
            data,
            this.getLastBlock().hash
        );
        newBlock.mineBlock(this.difficulty);
        this.chain.push(newBlock);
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

console.log("=== Тест Proof-of-Work ===");
const simpleChain = new Blockchain();

simpleChain.addBlock("Транзакція 1");
simpleChain.addBlock("Транзакція 2");

console.log("Ланцюг валідний?", simpleChain.isValid());

simpleChain.chain[1].data = "ЗЛАМАНІ ДАНІ";
console.log("Після злому валідний?", simpleChain.isValid());