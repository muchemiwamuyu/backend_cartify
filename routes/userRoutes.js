import express from 'express';
import { createUser, loginUser } from '../controller/userControllers.js';

const router = express.Router();

router.post('/users', createUser);
router.post('/login/users', loginUser);

export default router;