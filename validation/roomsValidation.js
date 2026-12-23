const Joi = require("joi");

const validateRoom = (value) => {
  const schema = Joi.object({
    building_id: Joi.number().integer().min(1).required(),
    room_number: Joi.string().max(10).required(),
    capacity: Joi.number().integer().min(1).allow(null),
    room_type: Joi.string().max(20).allow(null),
    has_projector: Joi.boolean().allow(null),
  });
  return schema.validate(value);
};

const validateRoomUpdate = (value) => {
  const schema = Joi.object({
    building_id: Joi.number().integer().min(1),
    room_number: Joi.string().max(10),
    capacity: Joi.number().integer().min(1).allow(null),
    room_type: Joi.string().max(20).allow(null),
    has_projector: Joi.boolean().allow(null),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateRoom, validateRoomUpdate };
