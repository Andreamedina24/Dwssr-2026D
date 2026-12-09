// Importando modulos de express
import express from 'express';

import getUsers, { login, logout, register } from './users.controller.js';

// Creando un enrutador de express
const usersRouter = express.Router();

// Enrutando GET "/users/login"
usersRouter.get('/login', login);

// Enrutando GET "/users/logout"
usersRouter.get('/logout', logout);

// Enrutando GET "/users/register"
usersRouter.get('/register', register);

// Enrutando GET "/users"
usersRouter.get('/', getUsers);

export default usersRouter;