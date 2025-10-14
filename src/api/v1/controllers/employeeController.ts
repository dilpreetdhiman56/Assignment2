import { Request, Response } from "express";
import { HTTP_STATUS } from "../constants/httpConstants";
import { employeeService } from "../services/employeeService";
import { successResponse, errorResponse } from "../models/responseModel";

export const employeeController = {
  create: (req: Request, res: Response) => {
    const { name, position, department, email, phone, branchId } = req.body;
    if (!name || !position || !department || !email || !phone || !branchId) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Missing required fields"));
    }

    try {
      const employee = employeeService.create({
        name,
        position,
        department,
        email,
        phone,
        branchId,
      });

      res
        .status(HTTP_STATUS.CREATED)
        .json(successResponse(employee, "Employee created successfully"));
    } catch (err) {
      res
        .status(HTTP_STATUS.INTERNAL_SERVER_ERROR)
        .json(errorResponse("Failed to create employee", (err as Error).message));
    }
  },

  getAll: (_req: Request, res: Response) => {
    try {
      const employees = employeeService.getAll();
      res.json(successResponse(employees, "Employees retrieved successfully"));
    } catch (err) {
      res
        .status(HTTP_STATUS.INTERNAL_SERVER_ERROR)
        .json(errorResponse("Failed to retrieve employees", (err as Error).message));
    }
  },

  getById: (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Invalid ID"));
    }

    const employee = employeeService.getById(id);
    if (!employee) {
      return res
        .status(HTTP_STATUS.NOT_FOUND)
        .json(errorResponse("Employee not found"));
    }

    res.json(successResponse(employee, "Employee retrieved successfully"));
  },

  update: (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Invalid ID"));
    }

    const employee = employeeService.update(id, req.body);
    if (!employee) {
      return res
        .status(HTTP_STATUS.NOT_FOUND)
        .json(errorResponse("Employee not found"));
    }

    res.json(successResponse(employee, "Employee updated successfully"));
  },

  delete: (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Invalid ID"));
    }

    const success = employeeService.delete(id);
    if (!success) {
      return res
        .status(HTTP_STATUS.NOT_FOUND)
        .json(errorResponse("Employee not found"));
    }

    res.json(successResponse(null, "Employee deleted successfully"));
  },

  getByBranchId: (req: Request, res: Response) => {
    const branchId = parseInt(req.params.branchId);
    if (isNaN(branchId)) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Invalid branch ID"));
    }

    const employees = employeeService.getByBranchId(branchId);
    res.json(successResponse(employees, "Employees retrieved successfully"));
  },

  getByDepartment: (req: Request, res: Response) => {
    const { department } = req.params;
    if (!department) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Department is required"));
    }

    const employees = employeeService.getByDepartment(department);
    res.json(successResponse(employees, "Employees retrieved successfully"));
  },
};
