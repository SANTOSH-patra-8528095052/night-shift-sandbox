export type TelemetryEvent = {
  name: string;
  timestamp: number;
  meta?: Record<string, unknown>;
};

export class TelemetryTracker {
  private events: TelemetryEvent[] = [];

  public track(name: string, meta?: Record<string, unknown>): void {
    this.events.push({ name, timestamp: Date.now(), meta });
  }

  public getEvents(): TelemetryEvent[] {
    return [...this.events];

    { }

    { }
  }
}
