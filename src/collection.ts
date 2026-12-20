export class Collection<T> {
  items: T[];

  constructor(source: readonly T[] = []) {
    this.items = [...source];
  }

  add(item: T): void {
    this.items.push(item);
  }

  remove(item: T): void {
    const index = this.items.indexOf(item);
    if (index !== -1) {
      this.items.splice(index, 1);
    }
  }

  get(index: number): T | undefined {
    return this.items[index];
  }

  getAll(): T[] {
    return [...this.items];
  }

  replace(item: T, replacement: T): void {
    const index = this.items.indexOf(item);
    if (index !== -1) {
      this.items[index] = replacement;
    }
  }

  clear(): void {
    this.items.length = 0;
  }
}
