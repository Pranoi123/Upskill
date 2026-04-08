type JobFn = () => Promise<void>;

class SimpleQueue {
  private queue: JobFn[] = [];
  private running = false;

  async add(job: JobFn): Promise<void> {
    this.queue.push(job);
    if (!this.running) {
      this.processQueue();
    }
  }

  private async processQueue(): Promise<void> {
    this.running = true;
    while (this.queue.length > 0) {
      const job = this.queue.shift()!;
      try {
        await job();
      } catch (err) {
        console.error('[Queue] Job failed:', err);
      }
    }
    this.running = false;
  }

  get size(): number {
    return this.queue.length;
  }
}

export const certificateQueue = new SimpleQueue();
