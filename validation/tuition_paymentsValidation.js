const Joi = require("joi");

const validateTuitionPayment = (value) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().min(1).required(),
    semester_id: Joi.number().integer().min(1).required(),
    amount: Joi.number().precision(2).min(0).required(),
    method: Joi.string().max(20).required(),
    paid_at: Joi.date().iso().required(),
  });
  return schema.validate(value);
};

const validateTuitionPaymentUpdate = (value) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().min(1),
    semester_id: Joi.number().integer().min(1),
    amount: Joi.number().precision(2).min(0),
    method: Joi.string().max(20),
    paid_at: Joi.date().iso(),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateTuitionPayment, validateTuitionPaymentUpdate };
