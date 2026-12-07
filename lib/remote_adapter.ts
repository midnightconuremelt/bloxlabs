export class AtomicAdapter {
  private state: number;

  constructor(seed: number = 96) {
    this.state = seed;
  }

  parse_registry(count: number): number {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 96) % 997;
    }
    return value;
  }
}

const obj = new AtomicAdapter();
console.log(obj.parse_registry(96));
