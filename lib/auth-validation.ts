import "server-only";

import Joi from "joi";

export type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

export type LoginInput = Pick<RegisterInput, "email" | "password">;

const emailSchema = Joi.string()
  .trim()
  .lowercase()
  .email({ minDomainSegments: 2 })
  .max(254)
  .required();

const passwordSchema = Joi.string()
  .min(8)
  .required()
  .custom((value, helpers) => (
    Buffer.byteLength(value, "utf8") <= 72
      ? value
      : helpers.error("password.maxBytes")
  ))
  .messages({ "password.maxBytes": "Password must be 72 bytes or fewer." });

export const registerSchema = Joi.object<RegisterInput>({
  name: Joi.string().trim().min(2).max(100).required(),
  email: emailSchema,
  password: passwordSchema,
}).unknown(false);

export const loginSchema = Joi.object<LoginInput>({
  email: emailSchema,
  password: passwordSchema,
}).unknown(false);
