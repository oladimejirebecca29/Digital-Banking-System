const Joi = require("joi");

const transferSchema = Joi.object({
  toAccount: Joi.string().required(),
  amount: Joi.number().positive().required(),
  pin: Joi.string().required()
});

module.exports = transferSchema;