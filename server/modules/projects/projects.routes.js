import express from 'express';

import { showCreateForm, showDashboard } from './projects.controller.js';

const projectsRouter = express.Router();

// GET '/projects' - Muestra el Dashboard de proyectos
projectsRouter.get('/', showDashboard);

// GET '/projects/create' - Muestra el formulario para crear un nuevo proyecto
projectsRouter.get('/create', showCreateForm);

export default projectsRouter;