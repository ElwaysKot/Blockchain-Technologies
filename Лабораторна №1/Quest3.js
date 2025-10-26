const https = require('https');

class EtherscanClient {
    constructor(apiKey) {
        this.apiKey = apiKey;
    }

    makeRequest(url) {
        return new Promise((resolve, reject) => {
            https.get(url, (response) => {
                let data = '';

                response.on('data', (chunk) => {
                    data += chunk;
                });

                response.on('end', () => {
                    try {
                        const parsed = JSON.parse(data);
                        resolve(parsed);
                    } catch (error) {
                        reject('Помилка парсингу JSON');
                    }
                });

            }).on('error', (error) => {
                reject('Помилка мережі: ' + error.message);
            });
        });
    }

    async getLastBlock() {
        try {
            console.log("Отримую дані з Etherscan...");

            const blockNumberUrl = `https://api.etherscan.io/api?module=proxy&action=eth_blockNumber&apikey=${this.apiKey}`;
            const blockNumberData = await this.makeRequest(blockNumberUrl);
            
            if (blockNumberData.error) {
                throw new Error(blockNumberData.error.message);
            }

            const lastBlockHex = blockNumberData.result;
            const lastBlockNumber = parseInt(lastBlockHex, 16);

            console.log("\n=== Інформація про блок Ethereum ===");
            console.log("Останній блок номер:", lastBlockNumber);

            const blockInfoUrl = `https://api.etherscan.io/api?module=proxy&action=eth_getBlockByNumber&tag=${lastBlockHex}&boolean=true&apikey=${this.apiKey}`;
            const blockInfo = await this.makeRequest(blockInfoUrl);

            if (blockInfo.error) {
                throw new Error(blockInfo.error.message);
            }

            this.showBlockInfo(blockInfo.result);

            await this.getAverageTransactions(lastBlockNumber);

        } catch (error) {
            console.log("Помилка:", error.message || error);
            console.log("Перевірте API ключ та підключення до інтернету");
        }
    }

    showBlockInfo(block) {
        const timestamp = parseInt(block.timestamp, 16);
        const date = new Date(timestamp * 1000);
        const transactionsCount = block.transactions ? block.transactions.length : 0;

        console.log("Час створення:", date.toLocaleString());
        console.log("Кількість транзакцій:", transactionsCount);
        console.log("Хеш блоку:", block.hash);
        console.log("Хеш попереднього блоку:", block.parentHash);
        console.log("Складність:", parseInt(block.difficulty, 16));
        console.log("Розмір блоку:", parseInt(block.size, 16), "bytes");
    }

    async getAverageTransactions(lastBlockNumber) {
        try {
            console.log("\n=== Розрахунок середньої кількості транзакцій (5 блоків) ===");
            
            let totalTransactions = 0;
            let blocksToCheck = 5;

            for (let i = 0; i < blocksToCheck; i++) {
                const blockHex = '0x' + (lastBlockNumber - i).toString(16);
                const blockUrl = `https://api.etherscan.io/api?module=proxy&action=eth_getBlockByNumber&tag=${blockHex}&boolean=true&apikey=${this.apiKey}`;
                
                const blockInfo = await this.makeRequest(blockUrl);
                if (blockInfo.result && blockInfo.result.transactions) {
                    const txCount = blockInfo.result.transactions.length;
                    totalTransactions += txCount;
                    console.log(`Блок ${lastBlockNumber - i}: ${txCount} транзакцій`);
                }

                await new Promise(resolve => setTimeout(resolve, 200));
            }

            const average = totalTransactions / blocksToCheck;
            console.log(`\nСередня кількість транзакцій за ${blocksToCheck} блоків: ${average.toFixed(2)}`);

        } catch (error) {
            console.log("Помилка при розрахунку середнього:", error.message);
        }
    }
}

console.log("=== Частина 3: Отримання даних з Ethereum ===");
const etherscan = new EtherscanClient("C438IKY3DPQK5IHEYRTCSKP26ECHD8WATT");
etherscan.getLastBlock();