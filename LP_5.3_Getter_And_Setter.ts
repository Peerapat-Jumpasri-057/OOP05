class Product {
  private _price: number;

  constructor(price: number) {
    this._price = price;
  }

  get price(): number {
    return this._price;
  }

  set price(value: number) {
    if (value > 0) {
      this._price = value;
      console.log("ปรับราคาสำเร็จ");
    } else {
      console.log("ไม่สามารถกำหนดราคาสินค้าเป็นลบ");
    }
  }
}

const product = new Product(500);

console.log("ราคาในขณะนี้:", product.price);

product.price = 750;
console.log("ราคาที่ปรับเปลี่ยน:", product.price);

product.price = -100;
console.log("ราคาสุดท้าย:", product.price);