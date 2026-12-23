const Joi = require("joi");

const validateLibraryBook = (value) => {
  const schema = Joi.object({
    title: Joi.string().max(200).required(),
    author: Joi.string().max(120).required(),
    isbn: Joi.string().max(20).required(),
    published_year: Joi.number().integer().min(0).allow(null),
    copies_total: Joi.number().integer().min(0).required(),
  });
  return schema.validate(value);
};

const validateLibraryBookUpdate = (value) => {
  const schema = Joi.object({
    title: Joi.string().max(200),
    author: Joi.string().max(120),
    isbn: Joi.string().max(20),
    published_year: Joi.number().integer().min(0).allow(null),
    copies_total: Joi.number().integer().min(0),
  }).min(1);
  return schema.validate(value);
};

module.exports = { validateLibraryBook, validateLibraryBookUpdate };
