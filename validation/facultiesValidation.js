const Joi = require("joi");

const validateFaculty = (faculty) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(100).required(),
    dean_name: Joi.string().min(3).max(100).allow(null),
    phone_number: Joi.string().max(20).allow(null),
    founded_year: Joi.number().integer().min(1000).max(2100).allow(null),
  });

  return schema.validate(faculty);
};

const validateFacultyUpdate = (faculty) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(100),
    dean_name: Joi.string().min(3).max(100).allow(null),
    phone_number: Joi.string().max(20).allow(null),
    founded_year: Joi.number().integer().min(1000).max(2100).allow(null),
  }).min(1);

  return schema.validate(faculty);
};

module.exports = { validateFaculty, validateFacultyUpdate };
