const { pool } = require("../../db/pool");

/**
 * Repo = só SQL (sem regra de negócio).
 * Mantém as queries em um lugar só.
 */
async function listResources({ category, city, q }) {
  const where = ["1=1"];
  const values = [];

  if (category) {
    values.push(category);
    where.push(`category = $${values.length}`);
  }

  if (city) {
    values.push(city);
    where.push(`city = $${values.length}`);
  }

  if (q) {
    values.push(`%${q}%`);
    where.push(`(name ILIKE $${values.length} OR notes ILIKE $${values.length})`);
  }

  const sql = `
    SELECT id, name, category, city, address, phone, website, notes
    FROM resources
    WHERE ${where.join(" AND ")}
    ORDER BY name ASC
    LIMIT 300;
  `;

  const { rows } = await pool.query(sql, values);
  return rows;
}

async function createSuggestion(input) {
  const { rows } = await pool.query(
    `
    INSERT INTO suggestions (name, category, city, address, phone, website, notes)
    VALUES ($1,$2,$3,$4,$5,$6,$7)
    RETURNING id, status, created_at;
    `,
    [
      input.name,
      input.category,
      input.city,
      input.address ?? null,
      input.phone ?? null,
      input.website ?? null,
      input.notes ?? null
    ]
  );

  return rows[0];
}

module.exports = { listResources, createSuggestion };
