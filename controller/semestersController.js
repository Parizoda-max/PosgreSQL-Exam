const { Semester } = require("../models");
const {
  validateSemester,
  validateSemesterUpdate,
} = require("../validation/semestersValidation.js");
const { Op } = require("sequelize");

const include = [];
exports.createSemester = async (req, res) => {
  const { error } = validateSemester(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Semester.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getSemesters = async (req, res) => {
  try {
    const records = await Semester.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getSemesterById = async (req, res) => {
  try {
    const record = await Semester.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Semester not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateSemester = async (req, res) => {
  const { error } = validateSemesterUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Semester.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Semester not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteSemester = async (req, res) => {
  try {
    const record = await Semester.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Semester not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchSemester = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Semester.findAll({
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
