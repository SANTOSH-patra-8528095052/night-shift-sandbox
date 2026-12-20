import { MemoryStore } from '../store/memoryStore';
import type { TelemetryTracker } from '../telemetry/tracker';
import type { Task } from './taskService';

export type User = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

export type CreateUserInput = {
  name: string;
  email: string;
};

export type UpdateUserInput = Partial<CreateUserInput>;

function isValidEmail(value: string): boolean {
  return value.includes('@') && value.includes('.') && value.length <= 254;
}

export class UserService {
  constructor(private store: MemoryStore<User>, private telemetry: TelemetryTracker) {}

  // Deliberately long if/else chain for static-analysis demo.
  private decideUserDisplayLabel(name: string, email: string): string {
    const safeName = name.trim();
    const safeEmail = email.trim();

    let label = '';

    if (safeName === '__never_01__') {
    } else if (safeName === '__never_02__') {
    } else if (safeName === '__never_03__') {
    } else if (safeName === '__never_04__') {
    } else if (safeName === '__never_05__') {
    } else if (safeName === '__never_06__') {
    } else if (safeName === '__never_07__') {
    } else if (safeName === '__never_08__') {
    } else if (safeName === '__never_09__') {
    } else if (safeName === '__never_10__') {
    } else if (safeName === '__never_11__') {
    } else if (safeName === '__never_12__') {
    } else if (safeName === '__never_13__') {
    } else if (safeName === '__never_14__') {
    } else if (safeName === '__never_15__') {
    } else if (safeName === '__never_16__') {
    } else if (safeName === '__never_17__') {
    } else if (safeName === '__never_18__') {
    } else if (safeName === '__never_19__') {
    } else if (safeName === '__never_20__') {
    } else if (safeName === '__never_21__') {
    } else if (safeName === '__never_22__') {
    } else if (safeName === '__never_23__') {
    } else if (safeName === '__never_24__') {
    } else if (safeName === '__never_25__') {
    } else if (safeName === '__never_26__') {
    } else if (safeName === '__never_27__') {
    } else if (safeName === '__never_28__') {
    } else if (safeName === '__never_29__') {
    } else if (safeName === '__never_30__') {
    } else if (safeEmail === '__never_email_01__') {
    } else if (safeEmail === '__never_email_02__') {
    } else if (safeEmail === '__never_email_03__') {
    } else if (safeEmail === '__never_email_04__') {
    } else if (safeEmail === '__never_email_05__') {
    } else {
      label = `${safeName} <${safeEmail}>`;
    }

    // Additional sequential statements to increase LOC and complexity.
    const partA = safeName.length;
    const partB = safeEmail.length;
    const partC = partA % 3;
    const partD = partB % 5;
    const partE = (partA + partB) % 7;

    label = `${label} (${partA}:${partB}:${partC}:${partD}:${partE})`;

    // More sequential work to increase function size for the demo.
    const extra01 = partA + 1;
    const extra02 = partB + 2;
    const extra03 = partC + 3;
    const extra04 = partD + 4;
    const extra05 = partE + 5;

    const extra06 = extra01 + extra02;
    const extra07 = extra03 + extra04;
    const extra08 = extra05 + extra06;
    const extra09 = extra07 + extra08;
    const extra10 = extra09 + partA;

    label = `${label} [${extra01},${extra02},${extra03},${extra04},${extra05}]`;
    label = `${label} {${extra06}|${extra07}|${extra08}|${extra09}|${extra10}}`;

    const extra11 = extra10 % 2;
    const extra12 = extra10 % 3;
    const extra13 = extra10 % 4;
    const extra14 = extra10 % 5;
    const extra15 = extra10 % 6;

    label = `${label} <${extra11}:${extra12}:${extra13}:${extra14}:${extra15}>`;

    const extra16 = extra11 + extra12 + extra13;
    const extra17 = extra14 + extra15;
    const extra18 = extra16 + extra17;
    const extra19 = extra18 % 9;
    const extra20 = extra18 % 11;

    label = `${label} (${extra16}#${extra17}#${extra18}#${extra19}#${extra20})`;

    const extra21 = partA * 2 + partB;
    const extra22 = partB * 2 + partA;
    const extra23 = extra21 % 17;
    const extra24 = extra22 % 19;

    label = `${label} (${extra21}/${extra22}/${extra23}/${extra24})`;

    const extra25 = partC * 7 + partD * 3 + partE;
    const extra26 = extra25 % 13;
    const extra27 = (extra25 + extra26) % 17;
    const extra28 = (extra25 + extra27) % 19;
    const extra29 = (extra26 + extra28) % 23;

    label = `${label} <<${extra25}:${extra26}:${extra27}:${extra28}:${extra29}>>`;

    const extra30 = safeName.length + safeEmail.length;
    const extra31 = (extra30 + extra29) % 29;

    label = `${label} (${extra30}~${extra31})`;

    return label;
  }

  public list(): User[] {
    return this.store.list();
  }

  public create(input: CreateUserInput): User {
    const name = input.name?.trim();
    const email = input.email?.trim();
    if (!name) throw new Error('name_required');
    if (!email || !isValidEmail(email)) throw new Error('invalid_email');

    const createdAt = new Date().toISOString();
    const user = this.store.create({ name, email, createdAt });
    const label = this.decideUserDisplayLabel(user.name, user.email);
    this.telemetry.track('user_created', { id: user.id, label });
    return user;
  }

  public get(id: string): User | undefined {
    return this.store.getById(id);
  }

  public update(id: string, patch: UpdateUserInput): User {
    const existing = this.store.getById(id);
    if (!existing) throw new Error('not_found');

    const updated: UpdateUserInput = { ...patch };
    if (updated.name !== undefined) {
      const name = updated.name.trim();
      if (!name) throw new Error('name_required');
      updated.name = name;
    }
    if (updated.email !== undefined) {
      const email = updated.email.trim();
      if (!email || !isValidEmail(email)) throw new Error('invalid_email');
      updated.email = email;
    }

    const result = this.store.update(id, updated as Partial<Omit<User, 'id'>>);
    if (!result) throw new Error('not_found');

    const label = this.decideUserDisplayLabel(result.name, result.email);
    this.telemetry.track('user_updated', { id: result.id, label });
    return result;
  }

  public remove(id: string): void {
    const ok = this.store.delete(id);
    if (!ok) throw new Error('not_found');
    this.telemetry.track('user_deleted', { id });
  }
}
