const Joi = require("joi");

const validateExamResult = (value) => {
  const schema = Joi.object({
    exam_id: Joi.number().integer().min(1).required(),
    student_id: Joi.number().integer().min(1).required(),
    score: Joi.number().integer().min(0).required(),
    is_retake: Joi.boolean().required(),
  });
  return schema.validate(value);
};

const validateExamResultUpdate = (value) => {
  const schema = Joi.object({
    exam_id: Joi.number().integer().min(1),
    student_id: Joi.number().integer().min(1),
    score: Joi.number().integer().min(0),
    is_retake: Joi.boolean(),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateExamResult, validateExamResultUpdate };
