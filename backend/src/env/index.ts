import dotenv from 'dotenv'
dotenv.config({ path: '.env.production.local' })

import { z } from 'zod'

const envScheme = z.object({
    NODE_ENV: z.enum(['dev', 'prod', 'test', 'default']).default('default'),
    PORT: z.coerce.number().default(4000),
    JWT_SECRET: z.string().min(32).default('20730c9a1e381ee3487c1dee91063acfe6e61f5034ab2476615bc49a628c8fc7')
})

const _env = envScheme.safeParse(process.env)

if (!_env.success) {
    throw new Error(`🔴 Env have an error ${_env.error}`);
}

export const env = _env.data