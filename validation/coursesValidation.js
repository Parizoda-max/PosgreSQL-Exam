const Joi = require("joi");

const validateCourse = (value) => {
  const schema = Joi.object({
    department_id: Joi.number().integer().min(1).required(),
    code: Joi.string().max(15).required(),
    name: Joi.string().max(120).required(),
    credits: Joi.number().integer().min(1).required(),
    description: Joi.string().allow(null),
  });
  return schema.validate(value);
};

const validateCourseUpdate = (value) => {
  const schema = Joi.object({
    department_id: Joi.number().integer().min(1),
    code: Joi.string().max(15),
    name: Joi.string().max(120),
    credits: Joi.number().integer().min(1),
    description: Joi.string().allow(null),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateCourse, validateCourseUpdate };
