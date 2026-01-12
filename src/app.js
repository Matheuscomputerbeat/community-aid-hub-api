const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const pinoHttp = require("pino-http");

const { env } = require("./config/env");
const { logger } = require("./logger");

const { healthRouter } = require("./modules/health/health.router");
const { resourcesRouter } = require("./modules/resources/resources.router");
const { adminRouter } = require("./modules/admin/admin.router");
const { swaggerRouter } = require("./modules/swagger/swagger.router");

function createApp() {
  const app = express();

  // Logs (req/res)
  app.use(pinoHttp({ logger }));

  // Segurança básica
  app.use(helmet());

  // Limita requisições (protege contra abuso simples)
  app.use(rateLimit({ windowMs: 60_000, limit: 120 }));

  // JSON
  app.use(express.json({ limit: "200kb" }));

  // CORS (front)
  app.use(cors({ origin: env.corsOrigin }));

  // Rotas
  app.use("/docs", swaggerRouter);
  app.use("/health", healthRouter);
  app.use("/resources", resourcesRouter);
  app.use("/admin", adminRouter);

  // 404
  app.use((req, res) => res.status(404).json({ error: "Not found" }));

  // Handler de erro (último middleware)
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    logger.error({ err }, "Unhandled error");
    res.status(500).json({ error: "Internal server error" });
  });

  return app;
}

module.exports = { createApp };
