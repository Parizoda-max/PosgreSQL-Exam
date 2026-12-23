const Joi = require("joi");

const validateSemester = (value) => {
  const schema = Joi.object({
    name: Joi.string().max(30).required(),
    start_date: Joi.date().iso().required(),
    end_date: Joi.date().iso().required(),
  });
  return schema.validate(value);
};

const validateSemesterUpdate = (value) => {
  const schema = Joi.object({
    name: Joi.string().max(30),
    start_date: Joi.date().iso(),
    end_date: Joi.date().iso(),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateSemester, validateSemesterUpdate };
