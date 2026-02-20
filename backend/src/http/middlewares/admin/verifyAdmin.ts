import { NotHavePermission, AdminInternalError } from './../../../errors/middlewares/admin/VerifyAdminErrorHandle';
import { Request, Response, NextFunction } from 'express'

enum Role {
    user = "user",
    admin = "admin"
}

interface UserProps {
    sub: {
        email: string;
        password: string;
        type: Role;
        name: string;
        id: string;
        site_admin: boolean;
        createdAt: Date;
        updatedAt: Date;
    }
}

interface RequestWithUser extends Request {
    user?: {
        payload: UserProps;
    }
}

function hasPermission(userType: Role, siteAdmin: boolean): boolean {
    if (userType === Role.user) {
        return false;
    }

    if (userType === Role.admin && !siteAdmin) {
        return false;
    }

    return true;
}

export const VerifyAdmin = (req: RequestWithUser, res: Response, next: NextFunction) => {
    const { user } = req

    if (!user) {
        throw new AdminInternalError();
    }

    const userData = user.payload
    const { type, site_admin } = userData.sub

    if (!hasPermission(type, site_admin)) {
        res
            .status(403)
            .json({
                message: new NotHavePermission()
            })

        throw new NotHavePermission();
    }

    next()
}