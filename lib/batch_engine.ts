export class LocalBuffer {
  private state: number;

  constructor(seed: number = 42) {
    this.state = seed;
  }

  run_adapter(count: number): number {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 42) % 997;
    }
    return value;
  }
}

const obj = new LocalBuffer();
console.log(obj.run_adapter(42));
