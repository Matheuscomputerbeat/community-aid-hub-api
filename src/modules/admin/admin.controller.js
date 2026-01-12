const jwt = require("jsonwebtoken");
const { z } = require("zod");

const { env } = require("../../config/env");
const { listPendingSuggestions, approveSuggestion } = require("./admin.repo");

const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1)
});

const idSchema = z.string().uuid();

async function login(req, res) {
  const { username, password } = loginSchema.parse(req.body);

  const ok = username === env.adminUsername && password === env.adminPassword;
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ role: "admin" }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
  res.json({ token });
}

async function listSuggestions(_req, res) {
  const data = await listPendingSuggestions();
  res.json({ data });
}

async function approve(req, res) {
  const id = idSchema.parse(req.params.id);
  const result = await approveSuggestion(id);

  if (!result) return res.status(404).json({ error: "Suggestion not found" });
  res.json(result);
}

module.exports = { login, listSuggestions, approve };
