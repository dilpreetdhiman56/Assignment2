import { Employee } from "../../../data/employees";

let employees: Employee[] = [];
let currentId = 1;

export const employeeService = {
  create: (data: Omit<Employee, "ID">): Employee => {
    const newEmployee: Employee = { ID: currentId++, ...data };
    employees.push(newEmployee);
    return newEmployee;
  },

  getAll: (): Employee[] => employees,

  getById: (id: number): Employee | undefined =>
    employees.find((e) => e.ID === id),

  update: (id: number, data: Partial<Employee>): Employee | null => {
    const employee = employees.find((e) => e.ID === id);
    if (!employee) return null;
    Object.assign(employee, data);
    return employee;
  },

  delete: (id: number): boolean => {
    const index = employees.findIndex((e) => e.ID === id);
    if (index === -1) return false;
    employees.splice(index, 1);
    return true;
  },

  reset: () => {
    employees = [];
    currentId = 1;
  },
};
