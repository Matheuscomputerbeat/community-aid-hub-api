const { Pool } = require("pg");
const { env } = require("../config/env");
const { logger } = require("../logger");

/**
 * Pool de conexões:
 * - Reutiliza conexões
 * - Evita abrir/fechar a cada request
 */
const pool = new Pool({
  connectionString: env.databaseUrl
});

pool.on("error", (err) => {
  logger.error({ err }, "Unexpected PG pool error");
});

module.exports = { pool };
