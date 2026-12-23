const Joi = require("joi");

const validateStudent = (value) => {
  const schema = Joi.object({
    group_id: Joi.number().integer().min(1).required(),
    first_name: Joi.string().max(50).required(),
    last_name: Joi.string().max(50).required(),
    birth_date: Joi.date().iso().required(),
    gender: Joi.string().max(10).required(),
    email: Joi.string().max(120).allow(null),
    phone_number: Joi.string().max(20).allow(null),
    enrolled_at: Joi.date().iso().required(),
    status: Joi.string().max(20).required(),
  });
  return schema.validate(value);
};

const validateStudentUpdate = (value) => {
  const schema = Joi.object({
    group_id: Joi.number().integer().min(1),
    first_name: Joi.string().max(50),
    last_name: Joi.string().max(50),
    birth_date: Joi.date().iso(),
    gender: Joi.string().max(10),
    email: Joi.string().max(120).allow(null),
    phone_number: Joi.string().max(20).allow(null),
    enrolled_at: Joi.date().iso(),
    status: Joi.string().max(20),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateStudent, validateStudentUpdate };
