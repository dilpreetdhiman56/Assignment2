import { Request, Response } from "express";
import { HTTP_STATUS } from "../constants/httpConstants";
import { branchService } from "../services/branchService";

export const branchController = {
  create: (req: Request, res: Response) => {
    const { name, address, phone } = req.body ?? {};
    if (!name || !address || !phone) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json({ status: "error", message: "Missing required fields" });
    }

    try {
      const branch = branchService.create({ name, address, phone });
      return res.status(HTTP_STATUS.CREATED).json(branch);
    } catch (_err) {
      return res
        .status(HTTP_STATUS.INTERNAL_SERVER_ERROR)
        .json({ status: "error", message: "Failed to create branch" });
    }
  },

getAll: (_req: Request, res: Response) => {
  try {
    const branches = branchService.getAll();

    return res.status(HTTP_STATUS.OK).json({
      status: "success",
      data: branches,
    });
  } catch (_err) {
    return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
      status: "error",
      message: "Failed to retrieve branches",
      data: [],
    });
  }
},



  getById: (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json({ status: "error", message: "Invalid ID" });
    }

    const branch = branchService.getById(id);
    if (!branch) {
      return res
        .status(HTTP_STATUS.NOT_FOUND)
        .json({ status: "error", message: "Branch not found" });
    }
    return res.status(HTTP_STATUS.OK).json(branch);
  },

  update: (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json({ status: "error", message: "Invalid ID" });
    }

    const updated = branchService.update(id, req.body ?? {});
    if (!updated) {
      return res
        .status(HTTP_STATUS.NOT_FOUND)
        .json({ status: "error", message: "Branch not found" });
    }

    return res.status(HTTP_STATUS.OK).json(updated);
  },

  delete: (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json({ status: "error", message: "Invalid ID" });
    }

    const ok = branchService.delete(id);
    if (!ok) {
      return res
        .status(HTTP_STATUS.NOT_FOUND)
        .json({ status: "error", message: "Branch not found" });
    }

    return res.status(HTTP_STATUS.OK).json({ message: "Branch deleted successfully" });
  },
};
