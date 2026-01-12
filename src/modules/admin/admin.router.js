const { Router } = require("express");
const { login, listSuggestions, approve } = require("./admin.controller");
const { requireAuth } = require("./admin.auth");

const adminRouter = Router();

adminRouter.post("/login", login);
adminRouter.get("/suggestions", requireAuth, listSuggestions);
adminRouter.post("/suggestions/:id/approve", requireAuth, approve);

module.exports = { adminRouter };
