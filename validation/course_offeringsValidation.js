const Joi = require("joi");

const validateCourseOffering = (value) => {
  const schema = Joi.object({
    course_id: Joi.number().integer().min(1).required(),
    semester_id: Joi.number().integer().min(1).required(),
    teacher_id: Joi.number().integer().min(1).required(),
    max_students: Joi.number().integer().min(1).required(),
  });
  return schema.validate(value);
};

const validateCourseOfferingUpdate = (value) => {
  const schema = Joi.object({
    course_id: Joi.number().integer().min(1),
    semester_id: Joi.number().integer().min(1),
    teacher_id: Joi.number().integer().min(1),
    max_students: Joi.number().integer().min(1),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateCourseOffering, validateCourseOfferingUpdate };
