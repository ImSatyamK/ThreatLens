import express from 'express';
import { createProject,
    regenerateApiKey,
    getProjects,
    updateProject,
    deleteProject
} from '../controllers/project.controller.js';
import { protectRoute } from '../middleware/protectRoute.js';

export const projectRouter = express.Router();
projectRouter.use(protectRoute);

projectRouter.post('/', createProject);
projectRouter.get('/', getProjects);
projectRouter.patch('/:id', updateProject);
projectRouter.delete('/:id', deleteProject);
projectRouter.post('/:id/regenerate-api-key', regenerateApiKey);