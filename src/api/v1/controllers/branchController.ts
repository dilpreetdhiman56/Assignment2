import { Request, Response } from "express";
import { HTTP_STATUS } from "../constants/httpConstants";
import { branchService } from "../services/branchService";
import { successResponse, errorResponse } from "../models/responseModel";

export const branchController = {
  create: (req: Request, res: Response) => {
    const { name, address, phone } = req.body;
    if (!name || !address || !phone) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Missing required fields"));
    }

    try {
      const branch = branchService.create({ name, address, phone });
      return res
        .status(HTTP_STATUS.CREATED)
        .json(successResponse(branch, "Branch created successfully"));
    } catch (err) {
      return res
        .status(HTTP_STATUS.INTERNAL_SERVER_ERROR)
        .json(errorResponse("Failed to create branch", (err as Error).message));
    }
  },

  getAll: (_req: Request, res: Response) => {
    try {
      const branches = branchService.getAll();
      return res
        .status(HTTP_STATUS.OK)
        .json(successResponse(branches, "Branches retrieved successfully"));
    } catch (err) {
      return res
        .status(HTTP_STATUS.INTERNAL_SERVER_ERROR)
        .json(errorResponse("Failed to retrieve branches", (err as Error).message));
    }
  },

  getById: (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Invalid ID"));
    }

    const branch = branchService.getById(id);
    if (!branch) {
      return res
        .status(HTTP_STATUS.NOT_FOUND)
        .json(errorResponse("Branch not found"));
    }

    return res
      .status(HTTP_STATUS.OK)
      .json(successResponse(branch, "Branch retrieved successfully"));
  },

  update: (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Invalid ID"));
    }

    const updated = branchService.update(id, req.body);
    if (!updated) {
      return res
        .status(HTTP_STATUS.NOT_FOUND)
        .json(errorResponse("Branch not found"));
    }

    return res
      .status(HTTP_STATUS.OK)
      .json(successResponse(updated, "Branch updated successfully"));
  },

  delete: (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Invalid ID"));
    }

    const success = branchService.delete(id);
    if (!success) {
      return res
        .status(HTTP_STATUS.NOT_FOUND)
        .json(errorResponse("Branch not found"));
    }

    return res
      .status(HTTP_STATUS.OK)
      .json(successResponse(null, "Branch deleted successfully"));
  },
};