import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { employeeSchemas } from "../validation/employeeValidation";
import { employeeController } from "../controllers/employeeController";

const router: Router = express.Router();

/**
 * @openapi
 * /employees:
 *   get:
 *     summary: Retrieve all employees
 *     tags: [Employees]
 *     responses:
 *       '200':
 *         description: Successfully retrieved all employees
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Employee'
 *       '500':
 *         description: Server error while fetching employees
 */
router.get("/", employeeController.getAll);

/**
 * @openapi
 * /employees:
 *   post:
 *     summary: Create a new employee record
 *     tags: [Employees]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EmployeeCreate'
 *     responses:
 *       '201':
 *         description: Employee created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Employee'
 *       '400':
 *         description: Invalid input data
 *       '409':
 *         description: Employee with this ID or email already exists
 */
router.post(
  "/",
  validateRequest(employeeSchemas.create),
  employeeController.create
);

/**
 * @openapi
 * /employees/{id}:
 *   get:
 *     summary: Retrieve a specific employee by ID
 *     tags: [Employees]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the employee
 *     responses:
 *       '200':
 *         description: Employee found successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Employee'
 *       '404':
 *         description: Employee not found
 */
router.get(
  "/:id",
  validateRequest(employeeSchemas.getById),
  employeeController.getById
);

/**
 * @openapi
 * /employees/{id}:
 *   put:
 *     summary: Update an existing employee's information
 *     tags: [Employees]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the employee
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EmployeeUpdate'
 *     responses:
 *       '200':
 *         description: Employee updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Employee'
 *       '400':
 *         description: Invalid update data
 *       '404':
 *         description: Employee not found
 */
router.put(
  "/:id",
  validateRequest(employeeSchemas.update),
  employeeController.update
);

/**
 * @openapi
 * /employees/{id}:
 *   delete:
 *     summary: Delete an employee by ID
 *     tags: [Employees]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the employee
 *     responses:
 *       '200':
 *         description: Employee deleted successfully
 *       '404':
 *         description: Employee not found
 *       '500':
 *         description: Server error while deleting employee
 */
router.delete(
  "/:id",
  validateRequest(employeeSchemas.delete),
  employeeController.delete
);

/**
 * @openapi
 * /employees/branch/{branchId}:
 *   get:
 *     summary: Retrieve employees by branch ID
 *     tags: [Employees]
 *     parameters:
 *       - name: branchId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: Branch identifier to filter employees
 *     responses:
 *       '200':
 *         description: Successfully retrieved employees in the branch
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Employee'
 *       '404':
 *         description: No employees found for this branch
 */
router.get(
  "/branch/:branchId",
  validateRequest(employeeSchemas.getByBranchId),
  employeeController.getByBranchId
);

/**
 * @openapi
 * /employees/department/{department}:
 *   get:
 *     summary: Retrieve employees by department name
 *     tags: [Employees]
 *     parameters:
 *       - name: department
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "Finance"
 *         description: Department name to filter employees
 *     responses:
 *       '200':
 *         description: Successfully retrieved employees from the department
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Employee'
 *       '404':
 *         description: No employees found for this department
 */
router.get(
  "/department/:department",
  validateRequest(employeeSchemas.getByDepartment),
  employeeController.getByDepartment
);

export default router;
