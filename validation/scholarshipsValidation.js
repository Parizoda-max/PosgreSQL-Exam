const Joi = require("joi");

const validateScholarship = (value) => {
  const schema = Joi.object({
    name: Joi.string().max(100).required(),
    monthly_amount: Joi.number().precision(2).min(0).required(),
    min_gpa: Joi.number().precision(2).min(0).max(4).required(),
  });
  return schema.validate(value);
};

const validateScholarshipUpdate = (value) => {
  const schema = Joi.object({
    name: Joi.string().max(100),
    monthly_amount: Joi.number().precision(2).min(0),
    min_gpa: Joi.number().precision(2).min(0).max(4),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateScholarship, validateScholarshipUpdate };
