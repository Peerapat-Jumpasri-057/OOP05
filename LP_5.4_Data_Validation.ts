class Thermostat {
  private _temperature: number = 25;

  get temperature(): number {
    return this._temperature;
  }

  set temperature(value: number) {
    if (value >= 15 && value <= 30) {
      this._temperature = value;
      console.log("ปรับเปลี่ยนอุณหภูมิสำเร็จ");
    } else {
      console.log("ไม่สามารถปรับอุณหภูมิได้เกินระยะ (15-30°C)");
    }
  }
}

const thermostat = new Thermostat();

console.log("อุณหภูมิในขณะนี้:", thermostat.temperature);

thermostat.temperature = 28;
console.log("อุณหภูมิที่ปรับใหม่:", thermostat.temperature);

thermostat.temperature = 35;
console.log("อุณหภูมิล่าสุด:", thermostat.temperature);