const Joi = require("joi");

const validateDepartment = (department) => {
  const schema = Joi.object({
    faculty_id: Joi.number().integer().positive().required(),
    name: Joi.string().min(3).max(100).required(),
    phone_number: Joi.string().max(20).allow(null),
  });

  return schema.validate(department);
};

const validateDepartmentUpdate = (department) => {
  const schema = Joi.object({
    faculty_id: Joi.number().integer().positive(),
    name: Joi.string().min(3).max(100),
    phone_number: Joi.string().max(20).allow(null),
  }).min(1);

  return schema.validate(department);
};

module.exports = { validateDepartment, validateDepartmentUpdate };
