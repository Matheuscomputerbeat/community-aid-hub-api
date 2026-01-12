const { Router } = require("express");

const healthRouter = Router();

healthRouter.get("/", (_req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

module.exports = { healthRouter };
