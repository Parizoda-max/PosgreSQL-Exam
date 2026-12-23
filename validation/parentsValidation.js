const Joi = require("joi");

const validateParent = (value) => {
  const schema = Joi.object({
    first_name: Joi.string().max(50).required(),
    last_name: Joi.string().max(50).required(),
    phone_number: Joi.string().max(20).required(),
    workplace: Joi.string().max(120).allow(null),
  });
  return schema.validate(value);
};

const validateParentUpdate = (value) => {
  const schema = Joi.object({
    first_name: Joi.string().max(50),
    last_name: Joi.string().max(50),
    phone_number: Joi.string().max(20),
    workplace: Joi.string().max(120).allow(null),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateParent, validateParentUpdate };
