import { z } from 'zod';

const schema = z.object({
  PORT: z.coerce.number().int().positive().default(2567),
});

export interface ServerConfig {
  readonly port: number;
}

/** Fails fast at startup on invalid configuration. */
export function loadConfig(env: NodeJS.ProcessEnv): ServerConfig {
  return { port: schema.parse(env).PORT };
}
