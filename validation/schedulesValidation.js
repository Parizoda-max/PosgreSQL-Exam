const Joi = require("joi");

const validateSchedule = (value) => {
  const schema = Joi.object({
    offering_id: Joi.number().integer().min(1).required(),
    room_id: Joi.number().integer().min(1).required(),
    week_day: Joi.number().integer().min(1).max(7).required(),
    start_time: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/).required(),
    end_time: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/).required(),
  });
  return schema.validate(value);
};

const validateScheduleUpdate = (value) => {
  const schema = Joi.object({
    offering_id: Joi.number().integer().min(1),
    room_id: Joi.number().integer().min(1),
    week_day: Joi.number().integer().min(1).max(7),
    start_time: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/),
    end_time: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateSchedule, validateScheduleUpdate };
