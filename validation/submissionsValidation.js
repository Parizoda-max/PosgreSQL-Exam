const Joi = require("joi");

const validateSubmission = (value) => {
  const schema = Joi.object({
    assignment_id: Joi.number().integer().min(1).required(),
    student_id: Joi.number().integer().min(1).required(),
    submitted_at: Joi.date().iso().required(),
    file_url: Joi.string().max(255).required(),
    score: Joi.number().integer().min(0).allow(null),
  });
  return schema.validate(value);
};

const validateSubmissionUpdate = (value) => {
  const schema = Joi.object({
    assignment_id: Joi.number().integer().min(1),
    student_id: Joi.number().integer().min(1),
    submitted_at: Joi.date().iso(),
    file_url: Joi.string().max(255),
    score: Joi.number().integer().min(0).allow(null),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateSubmission, validateSubmissionUpdate };
