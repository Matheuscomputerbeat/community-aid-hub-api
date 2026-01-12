const { z } = require("zod");

const listQuerySchema = z.object({
  category: z.string().min(1).max(60).optional(),
  city: z.string().min(1).max(80).optional(),
  q: z.string().min(1).max(80).optional()
});

const suggestionInputSchema = z.object({
  name: z.string().min(2).max(120),
  category: z.string().min(2).max(60),
  city: z.string().min(2).max(80),
  address: z.string().max(140).optional().nullable(),
  phone: z.string().max(40).optional().nullable(),
  website: z.string().max(140).optional().nullable(),
  notes: z.string().max(240).optional().nullable()
});

module.exports = { listQuerySchema, suggestionInputSchema };
