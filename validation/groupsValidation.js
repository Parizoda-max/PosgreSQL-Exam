const Joi = require("joi");

const validateGroup = (value) => {
  const schema = Joi.object({
    program_id: Joi.number().integer().min(1).required(),
    curator_id: Joi.number().integer().min(1).required(),
    name: Joi.string().max(20).required(),
    start_year: Joi.number().integer().min(1900).required(),
    language: Joi.string().max(20).required(),
  });
  return schema.validate(value);
};

const validateGroupUpdate = (value) => {
  const schema = Joi.object({
    program_id: Joi.number().integer().min(1),
    curator_id: Joi.number().integer().min(1),
    name: Joi.string().max(20),
    start_year: Joi.number().integer().min(1900),
    language: Joi.string().max(20),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateGroup, validateGroupUpdate };
