const Joi = require("joi");

const validateBuilding = (value) => {
  const schema = Joi.object({
    name: Joi.string().max(80).required(),
    address: Joi.string().max(150).allow(null),
    floors: Joi.number().integer().min(1).allow(null),
  });
  return schema.validate(value);
};

const validateBuildingUpdate = (value) => {
  const schema = Joi.object({
    name: Joi.string().max(80),
    address: Joi.string().max(150).allow(null),
    floors: Joi.number().integer().min(1).allow(null),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateBuilding, validateBuildingUpdate };
