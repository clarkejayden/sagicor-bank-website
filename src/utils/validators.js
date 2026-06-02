import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberDevice: z.boolean().optional(),
});

export const transferSchema = z.object({
  fromAccount: z.string().min(1, 'Please select a source account'),
  toAccount: z.string().min(1, 'Please select a destination'),
  amount: z.coerce.number().positive('Amount must be greater than 0'),
  transferDate: z.string().min(1, 'Please select a date'),
  description: z.string().optional(),
});

export const payeeSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(7, 'Valid phone number required'),
  accountNumber: z.string().min(4, 'Account number required'),
});

export const serviceFormSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  accountNumber: z.string().min(4, 'Account number required'),
  notes: z.string().optional(),
});

export const fraudReportSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  accountNumber: z.string().min(4, 'Account number required'),
  description: z.string().min(10, 'Please describe the incident'),
});

export const forgotPasswordSchema = z.object({
  username: z.string().min(3, 'Username is required'),
  email: z.string().email('Valid email required'),
});
