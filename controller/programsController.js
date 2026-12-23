const { Program, Department } = require("../models");
const {
  validateProgram,
  validateProgramUpdate,
} = require("../validation/programsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Department, as: "department" }];
exports.createProgram = async (req, res) => {
  const { error } = validateProgram(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Program.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getPrograms = async (req, res) => {
  try {
    const records = await Program.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getProgramById = async (req, res) => {
  try {
    const record = await Program.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Program not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateProgram = async (req, res) => {
  const { error } = validateProgramUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Program.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Program not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteProgram = async (req, res) => {
  try {
    const record = await Program.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Program not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchProgram = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Program.findAll({
        where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { degree_level: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ department_id: Number(query) }, { duration_years: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
