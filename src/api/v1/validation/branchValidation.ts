import Joi from "joi";

/**
 * @openapi
 * components:
 *   schemas:
 *     Branch:
 *       type: object
 *       required:
 *         - id
 *         - name
 *         - address
 *         - phone
 *       properties:
 *         id:
 *           type: integer
 *           description: Unique identifier for the branch
 *           example: 101
 *         name:
 *           type: string
 *           minLength: 3
 *           maxLength: 50
 *           description: Official name of the branch
 *           example: "Downtown Branch"
 *         address:
 *           type: string
 *           minLength: 5
 *           maxLength: 200
 *           description: Physical address of the branch
 *           example: "123 Portage Ave, Winnipeg, MB R3C 2A6"
 *         phone:
 *           type: string
 *           pattern: '^[0-9\\-()\\s]{10,15}$'
 *           description: Contact phone number of the branch
 *           example: "(204) 555-7890"
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Timestamp when the branch record was created
 *           example: "2025-02-10T09:30:00Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Timestamp when the branch record was last updated
 *           example: "2025-02-14T11:45:00Z"
 *
 *     BranchCreate:
 *       type: object
 *       required:
 *         - name
 *         - address
 *         - phone
 *       properties:
 *         name:
 *           type: string
 *           minLength: 3
 *           maxLength: 50
 *           example: "Downtown Branch"
 *         address:
 *           type: string
 *           minLength: 5
 *           maxLength: 200
 *           example: "123 Portage Ave, Winnipeg, MB"
 *         phone:
 *           type: string
 *           pattern: '^[0-9\\-()\\s]{10,15}$'
 *           example: "(204) 555-1234"
 *
 *     BranchUpdate:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           minLength: 3
 *           maxLength: 50
 *           example: "Uptown Branch"
 *         address:
 *           type: string
 *           minLength: 5
 *           maxLength: 200
 *           example: "456 Pembina Hwy, Winnipeg, MB"
 *         phone:
 *           type: string
 *           pattern: '^[0-9\\-()\\s]{10,15}$'
 *           example: "(204) 555-6789"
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
 *           description: Descriptive error message
 *           example: "Branch name is required"
 *         details:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               field:
 *                 type: string
 *                 example: "name"
 *               issue:
 *                 type: string
 *                 example: "must be at least 3 characters long"
 *           description: Detailed validation error messages (optional)
 */

// -------------------- Joi Validation Schemas --------------------

export const branchSchemas = {
  create: {
    body: Joi.object({
      name: Joi.string().min(3).max(50).required().messages({
        "any.required": "Branch name is required",
        "string.empty": "Branch name cannot be empty",
      }),
      address: Joi.string().min(5).max(200).required().messages({
        "any.required": "Address is required",
        "string.empty": "Address cannot be empty",
      }),
      phone: Joi.string()
        .pattern(/^[0-9\-()\s]{10,15}$/)
        .required()
        .messages({
          "any.required": "Phone number is required",
          "string.pattern.base": "Phone must be 10 digits",
        }),
    }),
  },

  update: {
    body: Joi.object({
      name: Joi.string().min(3).max(50).optional(),
      address: Joi.string().min(5).max(200).optional(),
      phone: Joi.string().pattern(/^[0-9\-()\s]{10,15}$/).optional(),
    }),
  },

  getById: {
    params: Joi.object({
      id: Joi.number().required().messages({
        "any.required": "Branch ID is required",
        "string.empty": "Branch ID cannot be empty",
      }),
    }),
  },

  delete: {
    params: Joi.object({
      id: Joi.number().required().messages({
        "any.required": "Branch ID is required",
        "string.empty": "Branch ID cannot be empty",
      }),
    }),
  },
};
