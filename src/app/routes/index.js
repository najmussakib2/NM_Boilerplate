import { Router } from 'express';
import { UserRoutes } from '../modules/user managment/User/user.route.js';
import { AuthRoutes } from '../modules/user managment/Auth/auth.route.js';


const router = Router();

const moduleRoutes = [

  {
    path: '/users',
    route: UserRoutes,
  },

  {
    path: '/auth',
    route: AuthRoutes,
  },

];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
