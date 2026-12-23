const { Assignment, CourseOffering } = require("../models");
const {
  validateAssignment,
  validateAssignmentUpdate,
} = require("../validation/assignmentsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: CourseOffering, as: "offering" }];
exports.createAssignment = async (req, res) => {
  const { error } = validateAssignment(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Assignment.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAssignments = async (req, res) => {
  try {
    const records = await Assignment.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAssignmentById = async (req, res) => {
  try {
    const record = await Assignment.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Assignment not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateAssignment = async (req, res) => {
  const { error } = validateAssignmentUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Assignment.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Assignment not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteAssignment = async (req, res) => {
  try {
    const record = await Assignment.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Assignment not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchAssignment = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Assignment.findAll({
        where: {
        [Op.or]: [
          { title: { [Op.iLike]: `%${query}%` } },
          { description: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ offering_id: Number(query) }, { max_score: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
