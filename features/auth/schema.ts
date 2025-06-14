import z from 'zod';

export const credentialsSchema = z.object({
    username: z
        .string()
        .min(3, "Username must be at least 3 characters long ")
        .max(20, "Username can not be longer than 20 characters")
        .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores."),
    password: z
        .string()
        .min(6, "Password must contain at least 6 characters long"),
});

