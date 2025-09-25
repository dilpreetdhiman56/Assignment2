import { Request, Response } from "express";
import { branchService } from "../services/branchService";

export const branchController = {
  create: (req: Request, res: Response) => {
    const { name, address, phone } = req.body;
    if (!name || !address || !phone) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const branch = branchService.create({ name, address, phone });
    return res.status(201).json(branch);
  },

  getAll: (_req: Request, res: Response) => {
    const branches = branchService.getAll();
    return res.status(200).json(branches);
  },

  getById: (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }
    const branch = branchService.getById(id);
    if (!branch) {
      return res.status(404).json({ error: "Branch not found" });
    }
    return res.status(200).json(branch);
  },

  update: (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }
    const updated = branchService.update(id, req.body);
    if (!updated) {
      return res.status(404).json({ error: "Branch not found" });
    }
    return res.status(200).json(updated);
  },

  delete: (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }
    const success = branchService.delete(id);
    if (!success) {
      return res.status(404).json({ error: "Branch not found" });
    }
    return res.status(200).json({ message: "Branch deleted successfully" });
  },
};
