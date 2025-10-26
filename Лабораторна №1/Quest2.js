class Validator {
    constructor(name, coins) {
        this.name = name;
        this.coins = coins;
    }
}

class PoSBlock {
    constructor(index, data, previousHash, validator) {
        this.index = index;
        this.data = data;
        this.previousHash = previousHash;
        this.validator = validator;
        this.timestamp = Date.now();
    }
}

class PoSBlockchain {
    constructor() {
        this.chain = [this.createFirstBlock()];
        this.validators = [
            new Validator("Аліса", 50),
            new Validator("Боб", 30),
            new Validator("Чарлі", 20)
        ];
        this.wins = { "Аліса": 0, "Боб": 0, "Чарлі": 0 };
    }

    createFirstBlock() {
        return new PoSBlock(0, "Перший блок", "0", "Система");
    }

    chooseValidator() {
        const totalCoins = this.validators.reduce((sum, v) => sum + v.coins, 0);
        let random = Math.random() * totalCoins;

        for (const validator of this.validators) {
            random -= validator.coins;
            if (random <= 0) return validator;
        }
        return this.validators[0];
    }

    addBlock(data) {
        const validator = this.chooseValidator();
        this.wins[validator.name]++;
        
        const newBlock = new PoSBlock(
            this.chain.length,
            data,
            this.chain[this.chain.length - 1].previousHash,
            validator.name
        );

        this.chain.push(newBlock);
        console.log(`Блок ${newBlock.index} створив: ${validator.name}`);
    }

    showStats() {
        console.log("\n=== Статистика валідаторів ===");
        for (const [name, wins] of Object.entries(this.wins)) {
            console.log(`${name}: ${wins} перемог`);
        }
    }
}

console.log("\n=== Тест Proof-of-Stake ===");
const posChain = new PoSBlockchain();

for (let i = 0; i < 10; i++) {
    posChain.addBlock(`Транзакція ${i}`);
}

posChain.showStats();