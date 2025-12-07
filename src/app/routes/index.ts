/* eslint-disable @typescript-eslint/no-explicit-any */
import express from 'express';

const router = express.Router();

const moduleRoutes: { path: string; route: any }[] = [
  //   {
  //     path: '/endpoint',
  //     route: Routes,
  //   },
];

moduleRoutes.forEach(module => router.use(module.path, module.route));
export const applicationRoutes = router;
