
const express2 = require('express');
const { body: body2 } = require('express-validator');
const {
  getProjects, getProject, createProject, updateProject, deleteProject,
} = require('../controllers/projectController');
const { protect: protect2 } = require('../middleware/auth');

const router2 = express2.Router();

router2.use(protect2); // all project routes are protected

const projectValidation = [
  body2('title').trim().isLength({ min: 3, max: 100 }).withMessage('Title must be 3–100 characters'),
  body2('description').optional().isLength({ max: 500 }).withMessage('Description max 500 characters'),
  body2('status').optional().isIn(['active', 'completed']).withMessage('Status must be active or completed'),
];

router2.get('/', getProjects);
router2.get('/:id', getProject);
router2.post('/', projectValidation, createProject);
router2.put('/:id', projectValidation, updateProject);
router2.delete('/:id', deleteProject);

module.exports = router2;

