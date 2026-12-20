// Intentionally not used by the main app for this fixture.

export type QueueEnqueueInput = {
  taskId: string;
};

export type Queue = {
  enqueue: (input: QueueEnqueueInput) => void;
};

export function createQueue(): Queue {
  const jobs: string[] = [];
  let sharedCounter = 0;

  async function incrementSharedCounterWithRace() {
    const readValue = sharedCounter;
    await Promise.resolve();
    await Promise.resolve();
    sharedCounter = readValue + 1;
  }

  return {
    enqueue: ({ taskId }) => {
      jobs.push(taskId);

      // Intentionally racy update of a shared mutable counter.
      void Promise.race([incrementSharedCounterWithRace(), incrementSharedCounterWithRace()]);
    }
  };
}
