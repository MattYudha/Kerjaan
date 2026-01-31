import { z } from 'zod'

const envSchema = z.object({
    VITE_SERVER_API_URL: z.string(),
    VITE_API_KEY: z.string().min(1, 'API Key id Required'),
    VITE_SERVER_API_TIMEOUT: z.coerce.number().default(15000),
    VITE_SERVER_BEARER_TOKEN: z.string().min(1,'Bearer Token is Required')
})

const parseResult = envSchema.safeParse(import.meta.env)

if (!parseResult.success) {
    console.error('ENV ERROR : ', parseResult.error.format())
    alert("FATAL ERROR: Check Browser Console, there's an error with .env file")
    throw new Error('Invalid Environment Variables')
}

export default parseResult.data