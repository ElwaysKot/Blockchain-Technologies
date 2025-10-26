import Web3 from 'web3';

const web3 = new Web3('http://127.0.0.1:7545');

const contractABI = [
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_newGreet",
				"type": "string"
			}
		],
		"name": "setGreet",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "greet",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]

const contractAddress = '0xd9145CCE52D386f254917e481eB44e9943F39138';

const helloWorldContract = new web3.eth.Contract(contractABI, contractAddress);

async function interactWithContract() {
    try {
        console.log('=== Початок взаємодії з контрактом ===\n');

        console.log('1. Читаємо поточне повідомлення...');
        const currentGreet = await helloWorldContract.methods.greet().call();
        console.log('Поточний greet:', currentGreet);

        console.log('\n2. Змінюємо повідомлення...');
        const accounts = await web3.eth.getAccounts();
        const newMessage = 'Hello from Web3! ' + Date.now();
        
        const receipt = await helloWorldContract.methods
            .setGreet(newMessage)
            .send({
                from: accounts[0],
                gas: 100000
            });
        
        console.log('Транзакція успішна! Хеш:', receipt.transactionHash);

        console.log('\n3. Читаємо оновлене повідомлення...');
        const updatedGreet = await helloWorldContract.methods.greet().call();
        console.log('Оновлений greet:', updatedGreet);

        console.log('\n=== Додаткова інформація ===');
        console.log('Адреса контракту:', contractAddress);
        console.log('Акаунт, який використано:', accounts[0]);
        console.log('Баланс акаунта:', await web3.eth.getBalance(accounts[0]), 'wei');

    } catch (error) {
        console.error('Помилка:', error);
    }
}

interactWithContract();