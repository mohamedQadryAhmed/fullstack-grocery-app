import express from 'express';
import {
  isAuth,
  login,
  logout,
  register,
} from '../controllers/authController.js';
import setTokenCookie from '../middlewares/setTokenCookie.js';
import authUser from '../middlewares/authUser.js';

const router = express.Router();

router.post('/register', setTokenCookie, register);
router.post('/login', setTokenCookie, login);
router.get('/is-auth', authUser, isAuth);
router.get('/logout', authUser, logout);

export default router;
