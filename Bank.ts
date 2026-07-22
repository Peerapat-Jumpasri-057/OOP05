class BankAccount {
    public readonly accountNo: string;
    private balance: number = 0;

    constructor(accno: string) {
        this.accountNo = accno;
    }

    public deposit(d: number) {
        if (d > 0) {
            this.balance += d;
            console.log("ฝากเงิน " + d + " เข้าบัญชี " + this.accountNo + " ยอดเงินคงเหลือ " + this.balance);
        } else {
            console.error("การฝากเงินต้องฝากด้วยค่าที่เป็นบวกเท่านั้น");
        }
    }

    public withdraw(w: number){
        if (this.balance<w){
            console.error("การถอนเงินต้องเป็นค่าที่เป็นบวกเท่านั้น");
        }
            this.balance -= w;
            console.log("ถอนเงิน " + w + " จากบัญชี " + this.accountNo + " ยอดเงินคงเหลือ " + this.balance);
    }

    public showBal() {
        return this.balance;
    }
}

const account1 = new BankAccount("12345678");
account1.deposit(500);
console.log(account1.accountNo);
console.log(account1.showBal());

const account2 = new BankAccount("87654321");
account2.deposit(2000);
account2.withdraw(1500);
console.log(account2.accountNo);
console.log(account2.showBal());
