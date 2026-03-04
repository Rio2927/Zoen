const { z } = require("zod");

const signupSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
  }),
});

const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    pw: z.string().min(6),
  }),
});

module.exports = {
  signupSchema,
  loginSchema,
};
