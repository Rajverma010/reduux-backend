import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { validate } from '../middleware/validate.middleware';
import { registerSchema, loginSchema } from '../validations/user.validation';

const router = Router();
const userController = new UserController();

router.post('/register', validate(registerSchema), userController.register.bind(userController));
router.post('/login', validate(loginSchema), userController.login.bind(userController));

export default router;
