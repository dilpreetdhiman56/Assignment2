import { Request, Response } from "express";
import { HTTP_STATUS } from "../constants/httpConstants";
import { employeeService } from "../services/employeeService";

export const employeeController = {
  create: (req: Request, res: Response) => {
    const { name, position, department, email, phone, branchId } = req.body;
    if (!name || !position || !department || !email || !phone || !branchId) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Missing required fields" });
    }

    const employee = employeeService.create({
      name,
      position,
      department,
      email,
      phone,
      branchId,
    });

    res.status(HTTP_STATUS.CREATED).json(employee);
  },

  getAll: (_req: Request, res: Response) => {
    res.json(employeeService.getAll());
  },

  getById: (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Invalid ID" });
    const employee = employeeService.getById(id);
    if (!employee) return res.status(HTTP_STATUS.NOT_FOUND).json({ error: "Employee not found" });
    res.json(employee);
  },

  update: (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Invalid ID" });
    const employee = employeeService.update(id, req.body);
    if (!employee) return res.status(HTTP_STATUS.NOT_FOUND).json({ error: "Employee not found" });
    res.json(employee);
  },

  delete: (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Invalid ID" });
    const success = employeeService.delete(id);
    if (!success) return res.status(HTTP_STATUS.NOT_FOUND).json({ error: "Employee not found" });
    res.json({ message: "Employee deleted successfully" });
  },

  getByBranchId: (req: Request, res: Response) => {
    const branchId = parseInt(req.params.branchId);
    if (isNaN(branchId)) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Invalid branch ID" });
    }
    const employees = employeeService.getByBranchId(branchId);
    res.json(employees);
    },

  getByDepartment: (req: Request, res: Response) => {
    const { department } = req.params;
    if (!department) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Department is required" });
    }
    const employees = employeeService.getByDepartment(department);
    res.json(employees);
    },
};