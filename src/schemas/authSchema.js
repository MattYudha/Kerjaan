import z from 'zod'

export const authSchema = z.object({
    username: z.string().min(1, 'Username Harus Diisi'),
    password: z.string().min(1, 'Kata Sandi Harus Diisi'),
    captcha: z.string().min(1, 'Kode Verifikasi Harus Diisi'),
})