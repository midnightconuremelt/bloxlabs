export class FastCache {
  private state: number;

  constructor(seed: number = 10) {
    this.state = seed;
  }

  resolve_client(count: number): number {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 10) % 997;
    }
    return value;
  }
}

const obj = new FastCache();
console.log(obj.resolve_client(10));
