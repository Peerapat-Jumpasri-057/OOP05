class FitnessProfile {
  private _weight: number;
  private _height: number;

  constructor(weight: number, height: number) {
    this._weight = weight;
    this._height = height;
  }

  set weight(value: number) {
    if (value > 0) {
      this._weight = value;
    } else {
      console.log("น้ำหนักไม่สามารถติดลบได้");
    }
  }

  get weight(): number {
    return this._weight;
  }

  set height(value: number) {
    if (value > 0) {
      this._height = value;
    } else {
      console.log("ความสูงไม่สามารถติดลบได้");
    }
  }

  get height(): number {
    return this._height;
  }

  get bmi(): number {
    return this._weight / (this._height * this._height);
  }
}

const profile = new FitnessProfile(70, 1.75);

console.log("น้ำหนัก:", profile.weight, "kg");
console.log("ความสูง:", profile.height, "m");
console.log("BMI:", profile.bmi.toFixed(2));

profile.weight = 75;
profile.height = 1.8;

console.log("BMI ใหม่:", profile.bmi.toFixed(2));

profile.weight = -10;
profile.height = 0;

console.log("BMI ล่าสุด:", profile.bmi.toFixed(2));