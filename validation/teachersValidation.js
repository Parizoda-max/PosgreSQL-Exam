const Joi = require("joi");

const validateTeacher = (value) => {
  const schema = Joi.object({
    department_id: Joi.number().integer().min(1).required(),
    supervisor_id: Joi.number().integer().min(1).allow(null),
    first_name: Joi.string().max(50).required(),
    last_name: Joi.string().max(50).required(),
    academic_degree: Joi.string().max(30).allow(null),
    email: Joi.string().max(120).allow(null),
    phone_number: Joi.string().max(20).allow(null),
    hire_date: Joi.date().iso().allow(null),
    salary: Joi.number().precision(2).min(0).allow(null),
  });
  return schema.validate(value);
};

const validateTeacherUpdate = (value) => {
  const schema = Joi.object({
    department_id: Joi.number().integer().min(1),
    supervisor_id: Joi.number().integer().min(1).allow(null),
    first_name: Joi.string().max(50),
    last_name: Joi.string().max(50),
    academic_degree: Joi.string().max(30).allow(null),
    email: Joi.string().max(120).allow(null),
    phone_number: Joi.string().max(20).allow(null),
    hire_date: Joi.date().iso().allow(null),
    salary: Joi.number().precision(2).min(0).allow(null),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateTeacher, validateTeacherUpdate };
