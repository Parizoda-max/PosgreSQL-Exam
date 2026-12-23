const Joi = require("joi");

const validateProgram = (value) => {
  const schema = Joi.object({
    department_id: Joi.number().integer().min(1).required(),
    name: Joi.string().max(120).required(),
    degree_level: Joi.string().max(20).required(),
    duration_years: Joi.number().integer().min(1).required(),
    yearly_fee: Joi.number().precision(2).min(0).required(),
  });
  return schema.validate(value);
};

const validateProgramUpdate = (value) => {
  const schema = Joi.object({
    department_id: Joi.number().integer().min(1),
    name: Joi.string().max(120),
    degree_level: Joi.string().max(20),
    duration_years: Joi.number().integer().min(1),
    yearly_fee: Joi.number().precision(2).min(0),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateProgram, validateProgramUpdate };
