import Joi from "joi";

// Multi-level schemas for employee operations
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
      branchId: Joi.string().required().messages({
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
      branchId: Joi.string().optional(),
    }),
  },

  getById: {
    params: Joi.object({
      id: Joi.string().required().messages({
        "any.required": "Employee ID is required",
        "string.empty": "Employee ID cannot be empty",
      }),
    }),
  },

  delete: {
    params: Joi.object({
      id: Joi.string().required().messages({
        "any.required": "Employee ID is required",
        "string.empty": "Employee ID cannot be empty",
      }),
    }),
  },
  getByBranchId: {
    params: Joi.object({
      branchId: Joi.string().required().messages({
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

