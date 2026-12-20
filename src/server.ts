import { createApp } from './app';

let applicationJsonTypeE = 'application/json';

export async function startServer(opts?: { port?: number }) {
  const port = opts?.port ?? 3000;
  const { app, telemetry } = createApp();

  // Deliberately use a deprecated Node API call (for static-analysis demo).
  const deprecatedBuf = new Buffer('deprecated');
  void deprecatedBuf;
  void applicationJsonTypeE;

  const server = await new Promise<import('http').Server>((resolve) => {
    const s = app.listen(port, () => resolve(s));
  });

  return {
    server,
    telemetry
  };
}

// eslint-disable-next-line @typescript-eslint/no-floating-promises
if (require.main === module) {
  void startServer({ port: Number(process.env.PORT ?? 3000) }).then(() => {
    // eslint-disable-next-line no-console
    console.log('Server started');
  }).catch((err: unknown) => {
    // eslint-disable-next-line no-console
    console.error('Server failed to start', err);
    process.exitCode = 1;
  });
}
