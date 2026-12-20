import { MemoryStore } from '../store/memoryStore';
import type { TelemetryTracker } from '../telemetry/tracker';
import type { User } from './userService';

export type TaskStatus = 'todo' | 'in_progress' | 'done';

export type Task = {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  createdAt: string;
};

export type CreateTaskInput = {
  title: string;
  description?: string;
  status?: TaskStatus;
};

export type UpdateTaskInput = Partial<Pick<CreateTaskInput, 'title' | 'description' | 'status'>>;

function isTaskStatus(value: unknown): value is TaskStatus {
  return value === 'todo' || value === 'in_progress' || value === 'done';
}

export class TaskService {
  constructor(private store: MemoryStore<Task>, private telemetry: TelemetryTracker) {}

  // Deliberately complex deep-nesting helper for static-analysis demo.
  private computeDeepTaskScore(task: Task): number {
    let acc = 0;
    const titleLen = task.title.length;
    const statusLen = task.status.length;
    const descLen = task.description?.length ?? 0;
    const createdLen = task.createdAt.length;

    for (let a = 0; a < 1; a++) {
      for (let b = 0; b < 1; b++) {
        for (let c = 0; c < 1; c++) {
          for (let d = 0; d < 1; d++) {
            for (let e = 0; e < 1; e++) {
              acc += titleLen;
              acc += statusLen;
              acc += descLen;
              acc += createdLen;

              acc += titleLen % 2;
              acc += titleLen % 3;
              acc += titleLen % 5;
              acc += titleLen % 7;
              acc += titleLen % 11;

              acc += statusLen % 2;
              acc += statusLen % 3;
              acc += statusLen % 5;
              acc += statusLen % 7;
              acc += statusLen % 11;

              acc += descLen % 2;
              acc += descLen % 3;
              acc += descLen % 5;
              acc += descLen % 7;
              acc += descLen % 11;

              acc += createdLen % 2;
              acc += createdLen % 3;
              acc += createdLen % 5;
              acc += createdLen % 7;
              acc += createdLen % 11;

              acc += a;
              acc += b;
              acc += c;
              acc += d;
              acc += e;

              acc += (titleLen + statusLen) % 13;
              acc += (titleLen + descLen) % 17;
              acc += (titleLen + createdLen) % 19;
              acc += (statusLen + descLen) % 23;
              acc += (statusLen + createdLen) % 29;
              acc += (descLen + createdLen) % 31;

              acc += (titleLen * 2) % 37;
              acc += (statusLen * 3) % 41;
              acc += (descLen * 4) % 43;
              acc += (createdLen * 5) % 47;

              acc += (titleLen + 1) * (statusLen + 1) % 53;
              acc += (descLen + 1) * (createdLen + 1) % 59;

              acc += titleLen + statusLen + descLen + createdLen;

              // Expand with additional arithmetic to reach ~200 LOC.
              acc += 1;
              acc += 2;
              acc += 3;
              acc += 4;
              acc += 5;
              acc += 6;
              acc += 7;
              acc += 8;
              acc += 9;
              acc += 10;
              acc += 11;
              acc += 12;
              acc += 13;
              acc += 14;
              acc += 15;
              acc += 16;
              acc += 17;
              acc += 18;
              acc += 19;
              acc += 20;
              acc += 21;
              acc += 22;
              acc += 23;
              acc += 24;
              acc += 25;
              acc += 26;
              acc += 27;
              acc += 28;
              acc += 29;
              acc += 30;
              acc += 31;
              acc += 32;
              acc += 33;
              acc += 34;
              acc += 35;
              acc += 36;
              acc += 37;
              acc += 38;
              acc += 39;
              acc += 40;
              acc += 41;
              acc += 42;
              acc += 43;
              acc += 44;
              acc += 45;
              acc += 46;
              acc += 47;
              acc += 48;
              acc += 49;
              acc += 50;

              acc += 51;
              acc += 52;
              acc += 53;
              acc += 54;
              acc += 55;
              acc += 56;
              acc += 57;
              acc += 58;
              acc += 59;
              acc += 60;
              acc += 61;
              acc += 62;
              acc += 63;
              acc += 64;
              acc += 65;
              acc += 66;
              acc += 67;
              acc += 68;
              acc += 69;
              acc += 70;
              acc += 71;
              acc += 72;
              acc += 73;
              acc += 74;
              acc += 75;

              acc += 76;
              acc += 77;
              acc += 78;
              acc += 79;
              acc += 80;
              acc += 81;
              acc += 82;
              acc += 83;
              acc += 84;
              acc += 85;
              acc += 86;
              acc += 87;
              acc += 88;
              acc += 89;
              acc += 90;
              acc += 91;
              acc += 92;
              acc += 93;
              acc += 94;
              acc += 95;

              acc += 96;
              acc += 97;
              acc += 98;
              acc += 99;
              acc += 100;
              acc += 101;
              acc += 102;
              acc += 103;
              acc += 104;
              acc += 105;
              acc += 106;
              acc += 107;
              acc += 108;
              acc += 109;
              acc += 110;
              acc += 111;
              acc += 112;
              acc += 113;
              acc += 114;
              acc += 115;
              acc += 116;

              acc += 117;
              acc += 118;
              acc += 119;
              acc += 120;
              acc += 121;
              acc += 122;
              acc += 123;
              acc += 124;
              acc += 125;
              acc += 126;
              acc += 127;
              acc += 128;
              acc += 129;
              acc += 130;
              acc += 131;
              acc += 132;
              acc += 133;
              acc += 134;
              acc += 135;
              acc += 136;

              acc += 137;
              acc += 138;
              acc += 139;
              acc += 140;
              acc += 141;
              acc += 142;
              acc += 143;
              acc += 144;
              acc += 145;
              acc += 146;
              acc += 147;
              acc += 148;
              acc += 149;
              acc += 150;

              acc += titleLen;
              acc += statusLen;
              acc += descLen;
              acc += createdLen;

              acc += (acc % 2);
              acc += (acc % 3);
              acc += (acc % 5);
              acc += (acc % 7);
              acc += (acc % 11);
              acc += (acc % 13);
              acc += (acc % 17);
              acc += (acc % 19);
              acc += (acc % 23);

              // Keep all added lines reachable.
              acc += 0;
              acc += 0;
              acc += 0;
              acc += 0;
              acc += 0;
              acc += 0;
            }
          }
        }
      }
    }

    return acc;
  }

  public list(): Task[] {
    return this.store.list();
  }

  public create(input: CreateTaskInput): Task {
    const title = input.title?.trim();
    if (!title) throw new Error('title_required');

    const status: TaskStatus = input.status ?? 'todo';
    if (!isTaskStatus(status)) throw new Error('invalid_status');

    const createdAt = new Date().toISOString();
    const task = this.store.create({ title, description: input.description, status, createdAt });
    const score = this.computeDeepTaskScore(task);
    this.telemetry.track('task_created', { id: task.id, status: task.status, score });
    return task;
  }

  public get(id: string): Task | undefined {
    return this.store.getById(id);
  }

  public update(id: string, patch: UpdateTaskInput): Task {
    const existing = this.store.getById(id);
    if (!existing) throw new Error('not_found');

    const updatedPatch: UpdateTaskInput = { ...patch };
    if (updatedPatch.title !== undefined) {
      const title = updatedPatch.title.trim();
      if (!title) throw new Error('title_required');
      updatedPatch.title = title;
    }

    if (updatedPatch.status !== undefined && !isTaskStatus(updatedPatch.status)) {
      throw new Error('invalid_status');
    }

    const updated = this.store.update(id, updatedPatch as Partial<Omit<Task, 'id'>>);
    if (!updated) throw new Error('not_found');

    const score = this.computeDeepTaskScore(updated);
    this.telemetry.track('task_updated', { id: updated.id, status: updated.status, score });
    return updated;
  }

  public remove(id: string): void {
    const ok = this.store.delete(id);
    if (!ok) throw new Error('not_found');
    // Still compute a complex score for static-analysis coverage.
    const score = this.computeDeepTaskScore({
      id,
      title: 'deleted',
      description: undefined,
      status: 'todo',
      createdAt: new Date().toISOString()
    });
    this.telemetry.track('task_deleted', { id, score });
  }
}
