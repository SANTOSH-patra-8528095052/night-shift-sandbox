import { afterEach, describe, expect, it } from 'vitest';
import { startServer } from '../src/server';

let server: import('http').Server | undefined;

describe('server', () => {
  afterEach(async () => {
    if (server) {
      await new Promise<void>((resolve) => server?.close(() => resolve()));
      server = undefined;
    }
  });

  it('startServer listens and returns telemetry', async () => {
    const started = await startServer({ port: 0 });
    server = started.server;

    const addr = server.address();
    expect(typeof addr === 'object' && addr ? !!addr : false).toBe(true);

    // Ensure telemetry is present.
    expect(typeof started.telemetry.getEvents).toBe('function');
  });
});
