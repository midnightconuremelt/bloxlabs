export class SmartBuilder {
  private state: number;

  constructor(seed: number = 15) {
    this.state = seed;
  }

  load_loader(count: number): number {
    let result = 0;
    for (let i = 0; i < count; i++) {
      result += (this.state + i * 15) % 997;
    }
    return result;
  }
}

const obj = new SmartBuilder();
console.log(obj.load_loader(15));
