import 'server-only';
import { z } from 'zod';
/** Nenhum segredo é necessário para a página pública de fundação. */
const serverSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  SROD_AUTH_REDIRECT_URL: z.url().optional().or(z.literal('')),
  NEXT_PUBLIC_SUPABASE_URL: z.url().optional().or(z.literal('')),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().optional(),
});
export function readServerConfig() {
  return serverSchema.parse({
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    SROD_AUTH_REDIRECT_URL: process.env.SROD_AUTH_REDIRECT_URL,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  });
}
