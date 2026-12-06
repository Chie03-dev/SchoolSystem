export const loginSchema = {
  email: (value: string) => Boolean(value.trim()),
  password: (value: string) => value.length >= 6,
} as const;
