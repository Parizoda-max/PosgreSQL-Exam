const { Parent, Student } = require("../models");
const {
  validateParent,
  validateParentUpdate,
} = require("../validation/parentsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Student, as: "students" }];
exports.createParent = async (req, res) => {
  const { error } = validateParent(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Parent.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getParents = async (req, res) => {
  try {
    const records = await Parent.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getParentById = async (req, res) => {
  try {
    const record = await Parent.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Parent not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateParent = async (req, res) => {
  const { error } = validateParentUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Parent.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Parent not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteParent = async (req, res) => {
  try {
    const record = await Parent.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Parent not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchParent = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Parent.findAll({
        where: {
        [Op.or]: [
          { first_name: { [Op.iLike]: `%${query}%` } },
          { last_name: { [Op.iLike]: `%${query}%` } },
          { phone_number: { [Op.iLike]: `%${query}%` } },
          { workplace: { [Op.iLike]: `%${query}%` } },
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
