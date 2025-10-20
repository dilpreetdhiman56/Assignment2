import { Branch } from "../models/branchModel";

let branches: Branch[] = [];
let currentId = 1;

const toNum = (v: number | string): number => {
  const n = typeof v === "string" ? parseInt(v, 10) : v;
  return Number.isFinite(n) ? n : NaN;
};

const mirror = {
  create: (branch: Branch) => {
    if (process.env.NODE_ENV === "test") return;
    void (async () => {
      try {
        const repo = await import("../repositories/firestoreRepository");
        const COLLECTION = "branches";
        await repo.createDocument<Branch>(COLLECTION, branch, String(branch.id));
      } catch {
      }
    })();
  },
  update: (id: number, data: Partial<Branch>) => {
    if (process.env.NODE_ENV === "test") return;
    void (async () => {
      try {
        const repo = await import("../repositories/firestoreRepository");
        const COLLECTION = "branches";
        await repo.updateDocument<Branch>(COLLECTION, String(id), data);
      } catch {
      }
    })();
  },
  delete: (id: number) => {
    if (process.env.NODE_ENV === "test") return;
    void (async () => {
      try {
        const repo = await import("../repositories/firestoreRepository");
        const COLLECTION = "branches";
        await repo.deleteDocument(COLLECTION, String(id));
      } catch {
      }
    })();
  },
  reset: () => {
    if (process.env.NODE_ENV === "test") return;
    void (async () => {
      try {
        const repo = await import("../repositories/firestoreRepository");
        const COLLECTION = "branches";
        const snap = await repo.getDocuments(COLLECTION);
        await Promise.all(snap.docs.map((d) => repo.deleteDocument(COLLECTION, d.id)));
      } catch {
      }
    })();
  },
};

export const branchService = {
  create: (data: Omit<Branch, "id">): Branch => {
    const newBranch: Branch = { id: currentId++, ...data };
    branches.push(newBranch);
    mirror.create(newBranch);
    return newBranch;
  },

  getAll: (): Branch[] => branches,

  getById: (id: number | string): Branch | undefined => {
    const target = toNum(id);
    if (Number.isNaN(target)) return undefined;
    return branches.find((b) => b.id === target);
  },

  update: (id: number | string, data: Partial<Branch>): Branch | null => {
    const target = toNum(id);
    if (Number.isNaN(target)) return null;

    const idx = branches.findIndex((b) => b.id === target);
    if (idx === -1) return null;

    const updated = { ...branches[idx], ...data };
    branches[idx] = updated;
    mirror.update(target, data);
    return updated;
  },

  delete: (id: number | string): boolean => {
    const target = toNum(id);
    if (Number.isNaN(target)) return false;

    const idx = branches.findIndex((b) => b.id === target);
    if (idx === -1) return false;

    branches.splice(idx, 1);
    mirror.delete(target);
    return true;
  },

  reset: (): void => {
    branches = [];
    currentId = 1;
    mirror.reset();
  },
};
