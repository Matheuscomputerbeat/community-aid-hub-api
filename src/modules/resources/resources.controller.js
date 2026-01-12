const { getResources, suggestResource } = require("./resources.service");
const { listQuerySchema, suggestionInputSchema } = require("./resources.schemas");

async function list(req, res, next) {
  try {
    const query = listQuerySchema.parse(req.query);
    const data = await getResources(query);
    res.json({ data });
  } catch (err) {
    next(err);
  }
}

async function createSuggestion(req, res, next) {
  try {
    const input = suggestionInputSchema.parse(req.body);
    const created = await suggestResource(input);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
}

module.exports = { list, createSuggestion };
