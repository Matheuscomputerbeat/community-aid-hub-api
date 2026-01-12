const { listResources, createSuggestion } = require("./resources.repo");

/**
 * Service = regra de negócio.
 * Aqui é pequeno, mas é um bom padrão para crescer.
 */
async function getResources(filters) {
  return listResources(filters);
}

async function suggestResource(input) {
  // Aqui poderia ter anti-spam, captcha etc.
  return createSuggestion(input);
}

module.exports = { getResources, suggestResource };
