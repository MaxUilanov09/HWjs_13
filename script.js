const Transaction = {
    DEPOSIT: 'deposit',
    WITHDRAW: 'withdraw'
}

const account = {
    user: {
        firstName: 'Bob',
        lastName: 'Hobbit',
        id: '0003479823'
    },
    balance: 7346.28,
    transactions: [],

    createTransaction(amount, type) {
        if (this.transactions.length === 0) {
            this.transactions.push({id: 0, amount: amount, type: type});
            return;
        }
        this.transactions.push({id: this.transactions[this.transactions.length - 1].id + 1, amount: amount, type: type});
        return;
    },

    deposit(depositAmount) {
        if (depositAmount >= 0) {
            this.balance += depositAmount;
            this.createTransaction(depositAmount, Transaction.DEPOSIT);
            return;
        }
        console.error("Cannot deposit a negative amount");
        return;
    },

    withdraw(withdrawAmount) {
        if (withdrawAmount < 0) {
            console.error("Cannot withdraw a negative amount");
            return;
        }
        if (withdrawAmount > this.balance) {
            console.error("Cannot withdraw more money than in the balance");
            return;
        }
        this.balance -= withdrawAmount;
        this.createTransaction(withdrawAmount, Transaction.WITHDRAW);
        return;
    },

    getBalance() {
        confirm(`balance: ${Math.round(this.balance * 100) / 100}$`);
        return this.balance;
    },

    showTransaction(transaction, strStart = '') {
        confirm(`${strStart} transaction:\nid: ${transaction.id}\namount: ${(-1 * (transaction.type === Transaction.WITHDRAW) + 1 * (transaction.type !== Transaction.WITHDRAW)) * transaction.amount}\n`);
    },

    getTransactionDetails(id) {
        const lastTransaction = this.transactions.find(x => x.id === id); // як треба
        // const lastTransaction = this.transactions[id]; // як швидко
        console.log("last:", lastTransaction);
        this.showTransaction(lastTransaction, "Last");
        return lastTransaction;
    },

    getTransactionTotal(type) {
        const sameTypeTransactions = this.transactions.filter(x => x.type === type);
        for (const transaction of sameTypeTransactions) {
            this.showTransaction(transaction);
        }
        return sameTypeTransactions;
    },

    inputAction(helpMenu) {
        const actionText = (!helpMenu) ? "Which action do you wish to take? (write 'help' for action list)" : "deposit\nwithdraw\nshow balance\nget name\nget transaction details\nget type transactions\nget all transactions\nhelp"
        const action = prompt(actionText).toLowerCase();
        let amount;
        switch (action) {
            case 'help':
                this.inputAction(true);
                break;   
            
            case 'deposit':
                amount = parseFloat(prompt(`How much do you with to ${action}`));
                this.deposit(amount);
                break;

            case 'withdraw':
                amount = parseFloat(prompt(`How much do you with to ${action}`));
                this.withdraw(amount);
                break;
            
            case 'show balance':
                this.getBalance();
                break;
            
            case 'get name':
                confirm(`Your name: ${this.user.firstName} ${this.user.lastName}`);
                break;

            case 'get transaction details':
                console.log(this.transactions);
                let transaction = this.getTransactionDetails(parseInt(prompt("Enter transaction id:")));
                console.log(transaction);
                break;
            
            case 'get type transactions':
                let typeTransactions = this.getTransactionTotal(prompt("Enter transaction type:"));
                console.log(typeTransactions);
                break;
            
            case 'get all transactions':
                let allTransaction = this.getTransactionTotal(Transaction.DEPOSIT).concat(this.getTransactionTotal(Transaction.WITHDRAW));
                console.log(allTransaction);
                break;
            
            default:
                console.error("Such action does not exist");
                break;
        }
        this.inputAction(false);
    }
}

account.inputAction(false);