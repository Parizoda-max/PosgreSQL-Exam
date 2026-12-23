const Joi = require("joi");

const validateExam = (value) => {
  const schema = Joi.object({
    offering_id: Joi.number().integer().min(1).required(),
    room_id: Joi.number().integer().min(1).required(),
    exam_type: Joi.string().max(20).required(),
    exam_date: Joi.date().iso().required(),
    max_score: Joi.number().integer().min(1).required(),
  });
  return schema.validate(value);
};

const validateExamUpdate = (value) => {
  const schema = Joi.object({
    offering_id: Joi.number().integer().min(1),
    room_id: Joi.number().integer().min(1),
    exam_type: Joi.string().max(20),
    exam_date: Joi.date().iso(),
    max_score: Joi.number().integer().min(1),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateExam, validateExamUpdate };
