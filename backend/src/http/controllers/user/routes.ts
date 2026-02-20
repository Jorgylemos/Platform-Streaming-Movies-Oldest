import { IRouter, Router } from 'express'
import { RegisterController } from '../../register';
import { AuthenticateController } from './auth';
import { LogoutController } from './logout';
import { VerifyJWT } from '../../middlewares/jwt/verifyJWT';
import { ProfileController } from './profile';
import { RefreshJWT } from '../../middlewares/jwt/refreshJWT';

const router: IRouter = Router();

router.post('/users', RegisterController) // User Register

router.post('/users/login', AuthenticateController) // User Authenticate

router.post('/users/logout', [VerifyJWT], LogoutController) // User Logout

router.get('/users/profile', [VerifyJWT], ProfileController) // User Profile

router.get('/users/refresh', [RefreshJWT], ProfileController) // Refresh User Token


export default router;