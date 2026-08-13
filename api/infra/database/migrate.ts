import { Pool } from "pg";

const createUrlsTable = `
CREATE TABLE IF NOT EXISTS urls (
  id VARCHAR(255) PRIMARY KEY,
  long_url TEXT NOT NULL,
  short_url TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
`;

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error("DATABASE_URL environment variable is not set");
    process.exit(1);
  }

  const pool = new Pool({ connectionString: databaseUrl });

  try {
    await pool.query(createUrlsTable);
    console.log("Migration completed: urls table is ready");
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

main();
