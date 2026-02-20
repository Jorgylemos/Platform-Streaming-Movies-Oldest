import express, { Express, NextFunction, Request, Response } from 'express'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import UserRoutes from './http/controllers/user/routes'
import AdminRoutes from './http/controllers/admin/routes'

const app: Express = express()

app.use(helmet({
    contentSecurityPolicy: {
        useDefaults: true,
        directives: {
            "font-src": ["'self'"],
            "style-src": ["'self'"]
        }
    },
    referrerPolicy: {
        policy: "no-referrer"
    },
    hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true
    },
    noSniff: true,
    frameguard: {
        action: "deny"
    }
}))

app.use(cors({
    credentials: true,
    origin: ['http://localhost:3000', 'http://localhost:5173'],
    methods: ['GET', 'HEAD', 'POST', 'PATCH', 'PUT', 'DELETE']
}))

app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.use('/api', AdminRoutes)
app.use('/api', UserRoutes)

app.use((req, res, next) => {
    res.status(404).json({ message: "Rota não encontrada" })
})

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json('Algo deu errado!');
});

export { app }