import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';
import { createTaskValidation, updateTaskValidation } from '../validations/task.js';

const router = express.Router();

// All routes are protected
router.use(protect);

router
  .route('/')
  .post(createTaskValidation, createTask)
  .get(getTasks);

router
  .route('/:id')
  .get(getTaskById)
  .put(updateTaskValidation, updateTask)
  .delete(deleteTask);

export default router;
