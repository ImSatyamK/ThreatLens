import express from 'express';
import { signUp, signIn, signOut, getUser } from '../controllers/auth.controller.js';
import { protectRoute } from '../middleware/protectRoute.js';

export const authRouter = express.Router();

authRouter.post('/signup', signUp);
authRouter.post('/signin', signIn);
authRouter.post('/signout', signOut);
authRouter.get('/user', protectRoute, getUser);