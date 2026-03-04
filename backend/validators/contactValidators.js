const { z } = require("zod");

const contactCreateSchema = z.object({
  body: z.object({
    email: z.string().email(),
    phone: z.string().min(10).max(15),
  }),
});

module.exports = {
  contactCreateSchema,
};
