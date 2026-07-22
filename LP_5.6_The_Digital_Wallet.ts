class Wallet {
  private _balance: number;

  constructor(balance: number) {
    this._balance = balance;
  }

  set balance(value: number) {
    if (value >= 0) {
      this._balance = value;
      console.log("ปรับเงินในบัญชีสำเร็จ");
    } else {
      console.log("เงินไม่สามารถเป็นค่าลบได้");
    }
  }

  get balance(): number {
    return this._balance;
  }

  get formattedBalance(): string {
    return `$${this._balance}`;
  }

  get balanceInTHB(): number {
    return this._balance * 33.5;
  }
}

const wallet = new Wallet(150);

console.log("เงิน:", wallet.formattedBalance);
console.log("เงินเป็นสกุลบาท:", wallet.balanceInTHB);

wallet.balance = 200;

console.log("ปรับเงิน:", wallet.formattedBalance);
console.log("ปรับเงินเป็นสกุลบาท:", wallet.balanceInTHB);

wallet.balance = -50;

console.log("เงินล่าสุด:", wallet.formattedBalance);
console.log("เงินเป็นสกุลบาทล่าสุด:", wallet.balanceInTHB);