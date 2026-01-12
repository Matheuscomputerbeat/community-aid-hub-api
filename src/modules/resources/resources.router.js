const { Router } = require("express");
const { list, createSuggestion } = require("./resources.controller");

const resourcesRouter = Router();

resourcesRouter.get("/", list);
resourcesRouter.post("/suggestions", createSuggestion);

module.exports = { resourcesRouter };
