const Joi = require("joi");

const validateLesson = (value) => {
  const schema = Joi.object({
    offering_id: Joi.number().integer().min(1).required(),
    room_id: Joi.number().integer().min(1).required(),
    lesson_date: Joi.date().iso().required(),
    topic: Joi.string().max(200).required(),
    lesson_type: Joi.string().max(20).required(),
  });
  return schema.validate(value);
};

const validateLessonUpdate = (value) => {
  const schema = Joi.object({
    offering_id: Joi.number().integer().min(1),
    room_id: Joi.number().integer().min(1),
    lesson_date: Joi.date().iso(),
    topic: Joi.string().max(200),
    lesson_type: Joi.string().max(20),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateLesson, validateLessonUpdate };
