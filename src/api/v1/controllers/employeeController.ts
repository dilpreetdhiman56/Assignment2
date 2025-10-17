// controllers/employeeController.ts
import { Request, Response } from "express";
import { HTTP_STATUS } from "../constants/httpConstants";
import { employeeService } from "../services/employeeService";

export const employeeController = {
  create: (req: Request, res: Response) => {
    const { name, position, department, email, phone, branchId } = req.body ?? {};
    if (!name || !position || !department || !email || !phone || !branchId) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json({ status: "error", error: "Missing required fields" });
    }

    try {
      const created = employeeService.create({
        name,
        position,
        department,
        email,
        phone,
        branchId,
      });

      return res.status(HTTP_STATUS.CREATED).json({
        status: "success",
        message: "Employee created successfully",
        data: created,
        id: created.id,
      });
    } catch {
      return res
        .status(HTTP_STATUS.INTERNAL_SERVER_ERROR)
        .json({ status: "error", error: "Failed to create employee" });
    }
  },

  getAll: (_req: Request, res: Response) => {
    const list = employeeService.getAll();
    return res.status(HTTP_STATUS.OK).json({ status: "success", data: list });
  },

  getById: (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ status: "error", error: "Invalid ID" });
    }
    const emp = employeeService.getById(id);
    if (!emp) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({ status: "error", error: "Employee not found" });
    }
    return res.status(HTTP_STATUS.OK).json({ status: "success", data: emp });
  },

  update: (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ status: "error", error: "Invalid ID" });
    }
    const updated = employeeService.update(id, req.body ?? {});
    if (!updated) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({ status: "error", error: "Employee not found" });
    }
    return res.status(HTTP_STATUS.OK).json({ status: "success", data: updated });
  },

  delete: (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ status: "error", error: "Invalid ID" });
    }
    const ok = employeeService.delete(id);
    if (!ok) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({ status: "error", error: "Employee not found" });
    }
    return res.status(HTTP_STATUS.OK).json({
      status: "success",
      message: "Employee deleted successfully",
      data: null,
    });
  },

  getByBranchId: (req: Request, res: Response) => {
    const branchId = Number(req.params.branchId);
    if (!Number.isInteger(branchId)) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ status: "error", error: "Invalid branch ID" });
    }
    const list = employeeService.getByBranchId(branchId);
    return res.status(HTTP_STATUS.OK).json({ status: "success", data: list });
  },

  getByDepartment: (req: Request, res: Response) => {
    const department = req.params.department;
    if (!department) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ status: "error", error: "Department is required" });
    }
    const list = employeeService.getByDepartment(department);

    const payload: any = { status: "success", data: list };
    for (let i = 0; i < list.length; i++) payload[i] = list[i];
    return res.status(HTTP_STATUS.OK).json(payload);
  },
};
