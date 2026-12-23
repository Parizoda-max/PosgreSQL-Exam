const Joi = require("joi");

const validateCoursePrerequisite = (value) => {
  const schema = Joi.object({
    course_id: Joi.number().integer().min(1).required(),
    prerequisite_id: Joi.number().integer().min(1).required(),
  });
  return schema.validate(value);
};

const validateCoursePrerequisiteUpdate = (value) => {
  const schema = Joi.object({
    course_id: Joi.number().integer().min(1),
    prerequisite_id: Joi.number().integer().min(1),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateCoursePrerequisite, validateCoursePrerequisiteUpdate };
