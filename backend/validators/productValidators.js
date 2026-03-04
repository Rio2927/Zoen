const { z } = require("zod");

const productBodySchema = z.object({
  brand: z.string().min(1),
  model: z.string().min(1),
  release_date: z.coerce.number().int().min(1970),
});

const productCreateSchema = z.object({
  body: productBodySchema,
});

const productDeleteSchema = z.object({
  body: productBodySchema,
});

module.exports = {
  productCreateSchema,
  productDeleteSchema,
};
