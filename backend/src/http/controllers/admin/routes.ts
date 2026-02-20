import { Router, IRouter } from 'express'
import swaggerUI from 'swagger-ui-express'
import { VerifyAdmin } from './../../middlewares/admin/verifyAdmin';
import { VerifyJWT } from './../../middlewares/jwt/verifyJWT';
import { UsersController } from './users';
import swaggerDocs from '../../../../swagger-docs.json'
import { UserByIDController } from './user-by-id';
import { UpdateUserController } from './update-user';
import { UploadController } from './file/upload'
import { upload } from '../../../config/multerConfig'

const router: IRouter = Router();

router.use('/admin/routes-management', [VerifyJWT, VerifyAdmin], swaggerUI.serve, swaggerUI.setup(swaggerDocs))

router.post('/admin/upload/file', [VerifyJWT, VerifyAdmin], upload.single('file'), UploadController)

router.get('/admin/users/all', [VerifyJWT, VerifyAdmin], UsersController) // Obter todos os usuários

router.get('/admin/users/:id', [VerifyJWT, VerifyAdmin], UserByIDController) // Obter usuário por ID

router.put('/admin/users/update', [VerifyJWT, VerifyAdmin], UpdateUserController) // Atualiza um usuário pelo ID

// router.delete('/admin/users/:id') // Deleta um usuário pelo ID

export default router;