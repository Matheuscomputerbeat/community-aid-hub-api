const { pool } = require("./pool");
const { logger } = require("../logger");

async function seed() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Apaga só dados de demo. Em produção não faria isso.
    await client.query("DELETE FROM suggestions;");
    await client.query("DELETE FROM resources;");

    await client.query(
      `
      INSERT INTO resources (name, category, city, address, phone, website, notes)
      VALUES
        ($1,$2,$3,$4,$5,$6,$7),
        ($8,$9,$10,$11,$12,$13,$14)
      `,
      [
        "Centro de Apoio Comunitário (Demo)",
        "Assistência Social",
        "São Paulo",
        "Rua Exemplo, 123",
        "(11) 0000-0000",
        "https://example.org",
        "Atendimento de segunda a sexta.",
        "Posto de Saúde (Demo)",
        "Saúde",
        "São Paulo",
        "Av. Exemplo, 456",
        "(11) 1111-1111",
        "https://example.org",
        "Vacinação e triagem."
      ]
    );

    await client.query("COMMIT");
    logger.info("Seed finished 🌱");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

seed().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
