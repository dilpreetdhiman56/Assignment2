/*
import { Router } from "express";
import { branchController } from "../controllers/branchController";

const router = Router();

router.post("/", branchController.create);
router.get("/", branchController.getAll);
router.get("/:id", branchController.getById);
router.put("/:id", branchController.update);
router.delete("/:id", branchController.delete);

export default router;
*/

import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { branchSchemas } from "../validation/branchValidation";
import { branchController } from "../controllers/branchController";

const router: Router = express.Router();

// GET all branches (no validation)
router.get("/", branchController.getAll);

// POST - create branch
router.post(
  "/",
  validateRequest(branchSchemas.create),
  branchController.create
);

// GET by ID
router.get(
  "/:id",
  validateRequest(branchSchemas.getById),
  branchController.getById
);

// PUT - update branch
router.put(
  "/:id",
  validateRequest(branchSchemas.update),
  branchController.update
);

// DELETE branch
router.delete(
  "/:id",
  validateRequest(branchSchemas.delete),
  branchController.delete
);

export default router;
