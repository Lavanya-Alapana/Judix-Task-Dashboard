import { body } from 'express-validator';

export const createTaskValidation = [
  body('title', 'Title is required').not().isEmpty(),
  body('description', 'Description is required').not().isEmpty(),
  body('status', 'Status must be one of: todo, in-progress, completed')
    .optional()
    .isIn(['todo', 'in-progress', 'completed']),
  body('priority', 'Priority must be one of: low, medium, high')
    .optional()
    .isIn(['low', 'medium', 'high']),
  body('dueDate', 'Please provide a valid date').optional().isISO8601(),
];

export const updateTaskValidation = [
  body('title', 'Title cannot be empty').optional().not().isEmpty(),
  body('description', 'Description cannot be empty').optional().not().isEmpty(),
  body('status', 'Status must be one of: todo, in-progress, completed')
    .optional()
    .isIn(['todo', 'in-progress', 'completed']),
  body('priority', 'Priority must be one of: low, medium, high')
    .optional()
    .isIn(['low', 'medium', 'high']),
  body('dueDate', 'Please provide a valid date').optional().isISO8601(),
];
