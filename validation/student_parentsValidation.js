const Joi = require("joi");

const validateStudentParent = (value) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().min(1).required(),
    parent_id: Joi.number().integer().min(1).required(),
    relation: Joi.string().max(20).required(),
  });
  return schema.validate(value);
};

const validateStudentParentUpdate = (value) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().min(1),
    parent_id: Joi.number().integer().min(1),
    relation: Joi.string().max(20),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateStudentParent, validateStudentParentUpdate };
