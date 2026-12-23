const Joi = require("joi");

const validateStudentProfile = (value) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().min(1).required(),
    passport_series: Joi.string().max(12).allow(null),
    home_address: Joi.string().max(200).allow(null),
    city: Joi.string().max(60).allow(null),
    has_dormitory: Joi.boolean().allow(null),
    photo_url: Joi.string().max(255).allow(null),
  });
  return schema.validate(value);
};

const validateStudentProfileUpdate = (value) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().min(1),
    passport_series: Joi.string().max(12).allow(null),
    home_address: Joi.string().max(200).allow(null),
    city: Joi.string().max(60).allow(null),
    has_dormitory: Joi.boolean().allow(null),
    photo_url: Joi.string().max(255).allow(null),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateStudentProfile, validateStudentProfileUpdate };
