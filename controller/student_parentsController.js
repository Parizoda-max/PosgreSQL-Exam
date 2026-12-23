const { StudentParent, Student, Parent } = require("../models");
const {
  validateStudentParent,
  validateStudentParentUpdate,
} = require("../validation/student_parentsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Student, as: "student" }, { model: Parent, as: "parent" }];
exports.createStudentParent = async (req, res) => {
  const { error } = validateStudentParent(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await StudentParent.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudentParents = async (req, res) => {
  try {
    const records = await StudentParent.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudentParentById = async (req, res) => {
  try {
    const record = await StudentParent.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("StudentParent not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateStudentParent = async (req, res) => {
  const { error } = validateStudentParentUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await StudentParent.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("StudentParent not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteStudentParent = async (req, res) => {
  try {
    const record = await StudentParent.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("StudentParent not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchStudentParent = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await StudentParent.findAll({
        where: {
        [Op.or]: [
          { relation: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ student_id: Number(query) }, { parent_id: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
