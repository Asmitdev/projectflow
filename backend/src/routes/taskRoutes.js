
const express3 = require('express');
const { body: body3 } = require('express-validator');
const {
  getTasksByProject, createTask, updateTask, deleteTask,
} = require('../controllers/taskController');
const { protect: protect3 } = require('../middleware/auth');

const router3 = express3.Router();

router3.use(protect3);

const taskValidation = [
  body3('title').trim().isLength({ min: 3, max: 100 }).withMessage('Title must be 3–100 characters'),
  body3('description').optional().isLength({ max: 500 }).withMessage('Description max 500 characters'),
  body3('status').optional().isIn(['todo', 'in-progress', 'done']).withMessage('Invalid status'),
  body3('dueDate').optional({ nullable: true }).isISO8601().withMessage('Invalid date format'),
];

router3.get('/project/:projectId', getTasksByProject);
router3.post('/project/:projectId', taskValidation, createTask);
router3.put('/:id', taskValidation, updateTask);
router3.delete('/:id', deleteTask);

module.exports = router3;