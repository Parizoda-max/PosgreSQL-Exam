const Joi = require("joi");

const validateAttendance = (value) => {
  const schema = Joi.object({
    lesson_id: Joi.number().integer().min(1).required(),
    student_id: Joi.number().integer().min(1).required(),
    is_present: Joi.boolean().required(),
    reason: Joi.string().max(150).allow(null),
  });
  return schema.validate(value);
};

const validateAttendanceUpdate = (value) => {
  const schema = Joi.object({
    lesson_id: Joi.number().integer().min(1),
    student_id: Joi.number().integer().min(1),
    is_present: Joi.boolean(),
    reason: Joi.string().max(150).allow(null),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateAttendance, validateAttendanceUpdate };
