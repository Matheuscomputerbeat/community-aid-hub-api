const { pool } = require("../../db/pool");

async function listPendingSuggestions() {
  const { rows } = await pool.query(
    `
    SELECT id, name, category, city, address, phone, website, notes, status, created_at
    FROM suggestions
    WHERE status = 'pending'
    ORDER BY created_at DESC
    LIMIT 300;
    `
  );
  return rows;
}

async function approveSuggestion(id) {
  // 1) Pega sugestão
  const { rows } = await pool.query("SELECT * FROM suggestions WHERE id = $1;", [id]);
  const sug = rows[0];
  if (!sug) return null;

  // 2) Cria resource
  await pool.query(
    `
    INSERT INTO resources (name, category, city, address, phone, website, notes)
    VALUES ($1,$2,$3,$4,$5,$6,$7);
    `,
    [sug.name, sug.category, sug.city, sug.address, sug.phone, sug.website, sug.notes]
  );

  // 3) Marca sugestão como aprovada
  await pool.query("UPDATE suggestions SET status = 'approved' WHERE id = $1;", [id]);

  return { ok: true };
}

module.exports = { listPendingSuggestions, approveSuggestion };
