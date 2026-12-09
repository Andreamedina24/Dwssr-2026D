// Importando los enrutadores de cada dominio
import homeRouter from '../modules/home/home.routes.js';
import diagRouter from '../modules/diagnostics/diagnostics.routes.js';
import usersRouter from '../modules/users/users.routes.js';
import projectsRouter from '../modules/projects/projects.routes.js';

// Estructura declarativa de rutas por dominio
const domainRoutes = [
  { basePath: '/', router: homeRouter },
  { basePath: '/users', router: usersRouter },
  { basePath: '/projects', router: projectsRouter, enabled: true },
  {
    basePath: '/',
    router: diagRouter,
    enabled: process.env.NODE_ENV !== 'production',
  },
];

// Registra las rutas habilitadas en la instancia de Express
export default function addRoutes(app) {
  domainRoutes
    .filter(({ enabled = true }) => enabled)
    .forEach(({ basePath, router }) => {
      app.use(basePath, router);
    });
}