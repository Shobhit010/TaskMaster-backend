import express from 'express';
import { registerUser, loginUser, logoutUser, getUserProfile, updateUserProfile } from '../controllers/authController';
import validate from '../middleware/validateMiddleware';
import { protect } from '../middleware/authMiddleware';
import { createUserSchema, loginUserSchema, updateUserSchema } from '../schema/authSchema';

const router = express.Router();

router.post('/register', validate(createUserSchema), registerUser);
router.post('/login', validate(loginUserSchema), loginUser);
router.post('/logout', logoutUser);
router.route('/profile')
    .get(protect, getUserProfile)
    .put(protect, validate(updateUserSchema), updateUserProfile);

export default router;
