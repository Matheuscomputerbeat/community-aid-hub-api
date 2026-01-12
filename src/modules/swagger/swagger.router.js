const { Router } = require("express");
const swaggerUi = require("swagger-ui-express");
const fs = require("fs");
const path = require("path");
const YAML = require("yaml");

const swaggerRouter = Router();

const specPath = path.join(__dirname, "../../../openapi.yaml");
const raw = fs.readFileSync(specPath, "utf8");
const spec = YAML.parse(raw);

swaggerRouter.use("/", swaggerUi.serve);
swaggerRouter.get("/", swaggerUi.setup(spec));

module.exports = { swaggerRouter };
