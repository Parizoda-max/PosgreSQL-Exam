const { Scholarship } = require("../models");
const {
  validateScholarship,
  validateScholarshipUpdate,
} = require("../validation/scholarshipsValidation.js");
const { Op } = require("sequelize");

const include = [];
exports.createScholarship = async (req, res) => {
  const { error } = validateScholarship(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Scholarship.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getScholarships = async (req, res) => {
  try {
    const records = await Scholarship.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getScholarshipById = async (req, res) => {
  try {
    const record = await Scholarship.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Scholarship not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateScholarship = async (req, res) => {
  const { error } = validateScholarshipUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Scholarship.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Scholarship not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteScholarship = async (req, res) => {
  try {
    const record = await Scholarship.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Scholarship not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchScholarship = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Scholarship.findAll({
        where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
