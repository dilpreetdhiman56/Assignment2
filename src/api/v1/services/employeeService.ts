import { Employee } from "../models/employeeModel";

let employees: Employee[] = [];
let currentId = 1;

const toNum = (v: number | string): number => {
  const n = typeof v === "string" ? parseInt(v, 10) : v;
  return Number.isFinite(n) ? n : NaN;
};

const mirror = {
  create: (employee: Employee) => {
    if (process.env.NODE_ENV === "test") return;
    void (async () => {
      try {
        const repo = await import("../repositories/firestoreRepository");
        const COLLECTION = "employees";
        await repo.createDocument<Employee>(COLLECTION, employee, String(employee.id));
      } catch {
      }
    })();
  },
  update: (id: number, data: Partial<Employee>) => {
    if (process.env.NODE_ENV === "test") return;
    void (async () => {
      try {
        const repo = await import("../repositories/firestoreRepository");
        const COLLECTION = "employees";
        await repo.updateDocument<Employee>(COLLECTION, String(id), data);
      } catch {
      }
    })();
  },
  delete: (id: number) => {
    if (process.env.NODE_ENV === "test") return;
    void (async () => {
      try {
        const repo = await import("../repositories/firestoreRepository");
        const COLLECTION = "employees";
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
        const COLLECTION = "employees";
        const snap = await repo.getDocuments(COLLECTION);
        await Promise.all(snap.docs.map((d) => repo.deleteDocument(COLLECTION, d.id)));
      } catch {
      }
    })();
  },
};

export const employeeService = {
  create: (data: Omit<Employee, "id">): Employee => {
    const newEmployee: Employee = { id: currentId++, ...data };
    employees.push(newEmployee);
    mirror.create(newEmployee);
    return newEmployee;
  },

  getAll: (): Employee[] => employees,

  getById: (id: number | string): Employee | undefined => {
    const target = toNum(id);
    if (Number.isNaN(target)) return undefined;
    return employees.find((e) => e.id === target);
  },

  update: (id: number | string, data: Partial<Employee>): Employee | null => {
    const target = toNum(id);
    if (Number.isNaN(target)) return null;

    const idx = employees.findIndex((e) => e.id === target);
    if (idx === -1) return null;

    const updated = { ...employees[idx], ...data };
    employees[idx] = updated;
    mirror.update(target, data);
    return updated;
  },

  delete: (id: number | string): boolean => {
    const target = toNum(id);
    if (Number.isNaN(target)) return false;

    const idx = employees.findIndex((e) => e.id === target);
    if (idx === -1) return false;

    employees.splice(idx, 1);
    mirror.delete(target);
    return true;
  },

  reset: (): void => {
    employees = [];
    currentId = 1;
    mirror.reset();
  },

  getByBranchId: (branchId: number | string): Employee[] => {
    const bId = toNum(branchId);
    if (Number.isNaN(bId)) return [];
    return employees.filter((e) => e.branchId === bId);
  },

  getByDepartment: (department: string): Employee[] =>
    employees.filter(
      (e) =>
        typeof e.department === "string" &&
        e.department.toLowerCase() === department.toLowerCase()
    ),
};
