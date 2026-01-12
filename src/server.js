const { env } = require("./config/env");
const { createApp } = require("./app");
const { logger } = require("./logger");

const app = createApp();

app.listen(env.port, () => {
  logger.info({ port: env.port }, "Community Aid Hub API running 🚀");
});
