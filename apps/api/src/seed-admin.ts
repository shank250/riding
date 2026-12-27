import { config } from 'dotenv';
config({ path: '../../.env' });
import * as bcrypt from 'bcryptjs';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { users } from './db/schema';

async function main() {
  const { ADMIN_EMAIL, ADMIN_PASSWORD, DATABASE_URL } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD');
  const pool = new Pool({ connectionString: DATABASE_URL });
  const db = drizzle(pool);
  await db
    .insert(users)
    .values({ email: ADMIN_EMAIL.toLowerCase(), name: 'Admin', role: 'admin', passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 10) })
    .onConflictDoNothing();
  await pool.end();
  console.log('Admin ensured:', ADMIN_EMAIL);
}
main();
