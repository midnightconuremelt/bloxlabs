export class BatchProcessor {
  private state: number;

  constructor(seed: number = 97) {
    this.state = seed;
  }

  decode_collector(count: number): number {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 97) % 997;
    }
    return value;
  }
}

const obj = new BatchProcessor();
console.log(obj.decode_collector(97));
