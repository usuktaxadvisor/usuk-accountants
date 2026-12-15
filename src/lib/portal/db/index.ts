import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

// Single pool per serverless instance; the connection strings are server-only.
const globalForDb = globalThis as unknown as { pgPool?: Pool };

const pool =
  globalForDb.pgPool ??
  // PORTAL_DATABASE_URL, when set, is the least-privilege runtime login (see docs/database-roles-and-deploys.md).
  // DATABASE_URL stays the owner login used for migrations, and is the fallback so removing the new
  // variable is the whole rollback.
  new Pool({ connectionString: process.env.PORTAL_DATABASE_URL || process.env.DATABASE_URL, max: 3 });

if (process.env.NODE_ENV !== 'production') globalForDb.pgPool = pool;

export const db = drizzle(pool, { schema });
export * as tables from './schema';
