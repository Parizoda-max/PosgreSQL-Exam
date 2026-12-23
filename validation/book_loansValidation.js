const Joi = require("joi");

const validateBookLoan = (value) => {
  const schema = Joi.object({
    book_id: Joi.number().integer().min(1).required(),
    student_id: Joi.number().integer().min(1).required(),
    borrowed_at: Joi.date().iso().required(),
    due_date: Joi.date().iso().required(),
    returned_at: Joi.date().iso().allow(null),
  });
  return schema.validate(value);
};

const validateBookLoanUpdate = (value) => {
  const schema = Joi.object({
    book_id: Joi.number().integer().min(1),
    student_id: Joi.number().integer().min(1),
    borrowed_at: Joi.date().iso(),
    due_date: Joi.date().iso(),
    returned_at: Joi.date().iso().allow(null),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateBookLoan, validateBookLoanUpdate };
