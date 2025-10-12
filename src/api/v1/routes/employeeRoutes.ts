/*
import { Router } from "express";
import { employeeController } from "../controllers/employeeController";

const router = Router();

router.post("/", employeeController.create);
router.get("/", employeeController.getAll);
router.put("/:id", employeeController.update);
router.delete("/:id", employeeController.delete);

router.get("/branch/:branchId", employeeController.getByBranchId);
router.get("/department/:department", employeeController.getByDepartment);

router.get("/:id", employeeController.getById);

export default router;
*/

import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { employeeSchemas } from "../validation/employeeValidation";
import { employeeController } from "../controllers/employeeController";

const router: Router = express.Router();

// GET all employees (no validation)
router.get("/", employeeController.getAll);

// POST - create employee
router.post(
  "/",
  validateRequest(employeeSchemas.create),
  employeeController.create
);

// GET employee by ID
router.get(
  "/:id",
  validateRequest(employeeSchemas.getById),
  employeeController.getById
);

// PUT - update employee
router.put(
  "/:id",
  validateRequest(employeeSchemas.update),
  employeeController.update
);

// DELETE employee
router.delete(
  "/:id",
  validateRequest(employeeSchemas.delete),
  employeeController.delete
);

// GET by branch ID
router.get(
  "/branch/:branchId",
  validateRequest(employeeSchemas.getByBranchId),
  employeeController.getByBranchId
);

// GET by department
router.get(
  "/department/:department",
  validateRequest(employeeSchemas.getByDepartment),
  employeeController.getByDepartment
);

export default router;
