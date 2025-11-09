import { z, ZodError } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().default('3001').transform(Number),

  //db settings from .env.development
  DATABASE_USER: z.string().nonempty('DATABASE_USER must be provided'),
  DATABASE_PASSWORD: z.string().nonempty('DATABASE_PASSWORD must be provided'),
  DATABASE_HOST: z.string().default('localhost'),
  DATABASE_PORT: z.string().default('5432').transform(Number),

  //Redis
});

export function validateEnvironment(config: Record<string, any>) {
  try {
    return EnvSchema.parse(config);
  } catch (e) {
    if (e instanceof ZodError) {
      const formattedErrors = e.issues
        .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
        .join(', ');
      throw new Error(`Environment validation failed: ${formattedErrors}`);
    }
    throw e;
  }
}
