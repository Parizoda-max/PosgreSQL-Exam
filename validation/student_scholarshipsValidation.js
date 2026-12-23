const Joi = require("joi");

const validateStudentScholarship = (value) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().min(1).required(),
    scholarship_id: Joi.number().integer().min(1).required(),
    semester_id: Joi.number().integer().min(1).required(),
    awarded_at: Joi.date().iso().required(),
  });
  return schema.validate(value);
};

const validateStudentScholarshipUpdate = (value) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().min(1),
    scholarship_id: Joi.number().integer().min(1),
    semester_id: Joi.number().integer().min(1),
    awarded_at: Joi.date().iso(),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateStudentScholarship, validateStudentScholarshipUpdate };
