const Joi = require("joi");

const validateAssignment = (value) => {
  const schema = Joi.object({
    offering_id: Joi.number().integer().min(1).required(),
    title: Joi.string().max(150).required(),
    description: Joi.string().allow(null),
    deadline: Joi.date().iso().required(),
    max_score: Joi.number().integer().min(1).required(),
  });
  return schema.validate(value);
};

const validateAssignmentUpdate = (value) => {
  const schema = Joi.object({
    offering_id: Joi.number().integer().min(1),
    title: Joi.string().max(150),
    description: Joi.string().allow(null),
    deadline: Joi.date().iso(),
    max_score: Joi.number().integer().min(1),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateAssignment, validateAssignmentUpdate };
