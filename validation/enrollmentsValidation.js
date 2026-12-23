const Joi = require("joi");

const validateEnrollment = (value) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().min(1).required(),
    offering_id: Joi.number().integer().min(1).required(),
    enrolled_at: Joi.date().iso().required(),
    final_grade: Joi.number().integer().min(0).max(100).allow(null),
  });
  return schema.validate(value);
};

const validateEnrollmentUpdate = (value) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().min(1),
    offering_id: Joi.number().integer().min(1),
    enrolled_at: Joi.date().iso(),
    final_grade: Joi.number().integer().min(0).max(100).allow(null),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateEnrollment, validateEnrollmentUpdate };
