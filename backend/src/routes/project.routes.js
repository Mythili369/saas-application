const express = require('express');
const router = express.Router();

const authenticate = require('../middleware/auth.middleware');

const {
  createProject,
  listProjects,
  getProjectById,
  updateProject,
  deleteProject,
  getProjectUsers
} = require('../controllers/project.controller');

/*
 API 12: Create Project
*/
router.post('/', authenticate, createProject);

/*
 API 13: List Projects
*/
router.get('/', authenticate, listProjects);

/*
 API: Get project users (MUST COME BEFORE :projectId)
*/
router.get(
  '/:projectId/users',
  authenticate,
  getProjectUsers
);

/*
 API 16: Get Project By ID
*/
router.get(
  '/:projectId',
  authenticate,
  getProjectById
);

/*
 API 14: Update Project
*/
router.put('/:projectId', authenticate, updateProject);

/*
 API 15: Delete Project
*/
router.delete('/:projectId', authenticate, deleteProject);

module.exports = router;
