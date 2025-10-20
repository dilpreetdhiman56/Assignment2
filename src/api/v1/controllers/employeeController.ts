import { Request, Response } from "express";
import { HTTP_STATUS } from "../constants/httpConstants";
import { employeeService } from "../services/employeeService";

export const employeeController = {
  create: async (req: Request, res: Response) => {
    const { name, position, department, email, phone, branchId } = req.body ?? {};
    if (!name || !position || !department || !email || !phone || !branchId) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json({ status: "error", error: "Missing required fields" });
    }

    try {
      const created = await employeeService.create({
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
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to create employee";
      return res
        .status(HTTP_STATUS.INTERNAL_SERVER_ERROR)
        .json({ status: "error", error: msg });
    }
  },

  getAll: async (_req: Request, res: Response) => {
    try {
      const list = await employeeService.getAll();
      return res.status(HTTP_STATUS.OK).json({ status: "success", data: list });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to fetch employees";
      return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ status: "error", error: msg });
    }
  },

  getById: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ status: "error", error: "Invalid ID" });
    }
    try {
      const emp = await employeeService.getById(id);
      if (!emp) {
        return res
          .status(HTTP_STATUS.NOT_FOUND)
          .json({ status: "error", error: "Employee not found" });
      }
      return res.status(HTTP_STATUS.OK).json({ status: "success", data: emp });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to fetch employee";
      return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ status: "error", error: msg });
    }
  },

  update: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ status: "error", error: "Invalid ID" });
    }
    try {
      const updated = await employeeService.update(id, req.body ?? {});
      if (!updated) {
        return res
          .status(HTTP_STATUS.NOT_FOUND)
          .json({ status: "error", error: "Employee not found" });
      }
      return res.status(HTTP_STATUS.OK).json({ status: "success", data: updated });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to update employee";
      return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ status: "error", error: msg });
    }
  },

  delete: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ status: "error", error: "Invalid ID" });
    }
    try {
      const ok = await employeeService.delete(id);
      if (!ok) {
        return res
          .status(HTTP_STATUS.NOT_FOUND)
          .json({ status: "error", error: "Employee not found" });
      }
      return res.status(HTTP_STATUS.OK).json({
        status: "success",
        message: "Employee deleted successfully",
        data: null,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to delete employee";
      return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ status: "error", error: msg });
    }
  },

  getByBranchId: async (req: Request, res: Response) => {
    const branchId = Number(req.params.branchId);
    if (!Number.isInteger(branchId)) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json({ status: "error", error: "Invalid branch ID" });
    }
    try {
      const list = await employeeService.getByBranchId(branchId);
      return res.status(HTTP_STATUS.OK).json({ status: "success", data: list });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to fetch by branch";
      return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ status: "error", error: msg });
    }
  },

  getByDepartment: async (req: Request, res: Response) => {
    const department = req.params.department;
    if (!department) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json({ status: "error", error: "Department is required" });
    }
    try {
      const list = await employeeService.getByDepartment(department);

      const payload: any = { status: "success", data: list };
      for (let i = 0; i < list.length; i++) payload[i] = list[i];

      return res.status(HTTP_STATUS.OK).json(payload);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to fetch by department";
      return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ status: "error", error: msg });
    }
  },
};
