export type CacheEntry<T> = {
  createdAt: number;
  val: T;
};

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalId: NodeJS.Timeout | undefined = undefined;
  #interval: number;

  constructor(delay: number) {
    this.#interval = delay;
    this.#startReapLoop();
  }

  #reap() {
    const now = Date.now();
    for (const [key, entry] of this.#cache) {
      if (entry.createdAt < now - this.#interval) {
        this.#cache.delete(key);
      }
    }
  }

  #startReapLoop() {
    this.#reapIntervalId = setInterval(() => {
      this.#reap();
    }, this.#interval);
  }

  public stopReapLoop() {
    if (this.#reapIntervalId) {
      clearInterval(this.#reapIntervalId);
      this.#reapIntervalId = undefined;
    }
  }

  public add<T>(key: string, value: T): void {
    this.#cache.set(key, { createdAt: Date.now(), val: value });
  }

  public get<T>(key: string): T {
    return this.#cache.get(key)?.val;
  }
}
