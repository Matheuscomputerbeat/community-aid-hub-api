const fs = require("fs");
const path = require("path");
const { pool } = require("./pool");
const { logger } = require("../logger");

/**
 * Migração simples:
 * - Pasta migrations/*.sql
 * - Tabela schema_migrations guarda o que já rodou
 *
 * Isso não é um "framework de migration", mas é suficiente e didático.
 */
async function ensureMigrationsTable(client) {
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      filename TEXT PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

async function getApplied(client) {
  const { rows } = await client.query("SELECT filename FROM schema_migrations;");
  return new Set(rows.map((r) => r.filename));
}

async function applyMigration(client, filename, sql) {
  await client.query("BEGIN");
  try {
    await client.query(sql);
    await client.query("INSERT INTO schema_migrations(filename) VALUES ($1);", [filename]);
    await client.query("COMMIT");
    logger.info({ filename }, "Migration applied");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  }
}

async function migrate() {
  const client = await pool.connect();
  try {
    await ensureMigrationsTable(client);

    const dir = path.join(__dirname, "../../migrations");
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".sql")).sort();

    const applied = await getApplied(client);

    for (const file of files) {
      if (applied.has(file)) continue;

      const sql = fs.readFileSync(path.join(dir, file), "utf8");
      await applyMigration(client, file, sql);
    }

    logger.info("Migrations finished ✅");
  } finally {
    client.release();
    await pool.end();
  }
}

migrate().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
