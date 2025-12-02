import Joi from "joi";

/**
 * @openapi
 * components:
 *   schemas:
 *     Employee:
 *       type: object
 *       required:
 *         - id
 *         - name
 *         - position
 *         - email
 *         - phone
 *         - department
 *         - branchId
 *       properties:
 *         id:
 *           type: integer
 *           description: Unique identifier for the employee
 *           example: 201
 *         name:
 *           type: string
 *           minLength: 3
 *           maxLength: 50
 *           description: Full name of the employee
 *           example: "Simran Kaur"
 *         position:
 *           type: string
 *           minLength: 2
 *           maxLength: 50
 *           description: Job title or position
 *           example: "Software Developer"
 *         email:
 *           type: string
 *           format: email
 *           description: Employee's official email address
 *           example: "simran.kaur@example.com"
 *         phone:
 *           type: string
 *           pattern: '^[+]?[\d\s\-()]{7,20}$'
 *           description: Contact phone number (international or local format)
 *           example: "+1-204-555-1234"
 *         department:
 *           type: string
 *           minLength: 2
 *           maxLength: 50
 *           description: Department name
 *           example: "Human Resources"
 *         branchId:
 *           type: integer
 *           description: Foreign key reference to the associated branch
 *           example: 101
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Timestamp when the employee record was created
 *           example: "2025-02-14T09:30:00Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Timestamp when the record was last updated
 *           example: "2025-02-15T15:45:00Z"
 *
 *     EmployeeCreate:
 *       type: object
 *       required:
 *         - name
 *         - position
 *         - email
 *         - phone
 *         - department
 *         - branchId
 *       properties:
 *         name:
 *           type: string
 *           minLength: 3
 *           maxLength: 50
 *           example: "Simran Kaur"
 *         position:
 *           type: string
 *           minLength: 2
 *           maxLength: 50
 *           example: "Software Developer"
 *         email:
 *           type: string
 *           format: email
 *           example: "simran.kaur@example.com"
 *         phone:
 *           type: string
 *           pattern: '^[+]?[\d\s\-()]{7,20}$'
 *           example: "+1-204-555-1234"
 *         department:
 *           type: string
 *           example: "IT Department"
 *         branchId:
 *           type: integer
 *           example: 101
 *
 *     EmployeeUpdate:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: "Gurpreet Singh"
 *         position:
 *           type: string
 *           example: "Senior Developer"
 *         email:
 *           type: string
 *           example: "gurpreet.singh@example.com"
 *         phone:
 *           type: string
 *           pattern: '^[0-9\\-()\\s]{10,15}$'
 *           example: "204-555-7890"
 *         department:
 *           type: string
 *           example: "Engineering"
 *         branchId:
 *           type: integer
 *           example: 102
 *
 *     Error:
 *       type: object
 *       required:
 *         - error
 *         - message
 *       properties:
 *         error:
 *           type: string
 *           description: Error type or code
 *           example: "VALIDATION_ERROR"
 *         message:
 *           type: string
 *           description: Human-readable error message
 *           example: "Employee email is required"
 *         details:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               field:
 *                 type: string
 *                 example: "email"
 *               issue:
 *                 type: string
 *                 example: "must be a valid email address"
 *           description: Optional list of detailed validation errors
 */
export const employeeSchemas = {
  create: {
    body: Joi.object({
      name: Joi.string().min(3).max(50).required().messages({
        "any.required": "Name is required",
        "string.empty": "Name cannot be empty",
      }),
      position: Joi.string().min(2).max(50).required().messages({
        "any.required": "Position is required",
        "string.empty": "Position cannot be empty",
      }),
      email: Joi.string().email().required().messages({
        "any.required": "Email is required",
        "string.email": "Email must be valid",
      }),
      phone: Joi.string().pattern(/^[+]?[\d\s\-()]{7,20}$/).required().messages({
          "any.required": "Phone number is required",
          "string.empty": "Phone number cannot be empty",
          "string.pattern.base":
            "Phone number must be valid (e.g. +1-204-555-1234 or 2045551234)",
        }),
      department: Joi.string().min(2).max(50).required().messages({
        "any.required": "Department is required",
        "string.empty": "Department cannot be empty",
      }),
      branchId: Joi.number().required().messages({
        "any.required": "Branch ID is required",
        "string.empty": "Branch ID cannot be empty",
      }),
    }),
  },

  update: {
    body: Joi.object({
      name: Joi.string().min(3).max(50).optional(),
      position: Joi.string().min(2).max(50).optional(),
      email: Joi.string().email().optional(),
      phone: Joi.string().pattern(/^[0-9\-()\s]{10,15}$/).optional(),
      department: Joi.string().min(2).max(50).optional(),
      branchId: Joi.number().optional(),
    }),
  },

  getById: {
    params: Joi.object({
      id: Joi.number().required().messages({
        "any.required": "Employee ID is required",
        "string.empty": "Employee ID cannot be empty",
      }),
    }),
  },

  delete: {
    params: Joi.object({
      id: Joi.number().required().messages({
        "any.required": "Employee ID is required",
        "string.empty": "Employee ID cannot be empty",
      }),
    }),
  },
  getByBranchId: {
    params: Joi.object({
      branchId: Joi.number().required().messages({
        "any.required": "Branch ID is required",
        "string.empty": "Branch ID cannot be empty",
      }),
    }),
  },

  getByDepartment: {
    params: Joi.object({
      department: Joi.string().required().messages({
        "any.required": "Department is required",
        "string.empty": "Department cannot be empty",
      }),
    }),
  },
};

