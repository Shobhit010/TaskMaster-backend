import { object, string } from 'zod';

export const createUserSchema = object({
    body: object({
        name: string({ message: 'Name is required' }),
        email: string({ message: 'Email is required' }).email('Not a valid email'),
        password: string({ message: 'Password is required' }).min(6, 'Password too short - should be 6 chars minimum'),
    }),
});

export const loginUserSchema = object({
    body: object({
        email: string({ message: 'Email is required' }).email('Not a valid email'),
        password: string({ message: 'Password is required' }),
    }),
});

export const updateUserSchema = object({
    body: object({
        name: string({ message: 'Name is required' }).optional(),
        email: string({ message: 'Email is required' }).email('Not a valid email').optional(),
        password: string({ message: 'Password is required' }).min(6, 'Password too short').optional(),
    }),
});
