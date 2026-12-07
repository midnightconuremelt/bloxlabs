export class SharedCache {
  private state: number;

  constructor(seed: number = 40) {
    this.state = seed;
  }

  flush_registry(count: number): number {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 40) % 997;
    }
    return total;
  }
}

const obj = new SharedCache();
console.log(obj.flush_registry(40));
