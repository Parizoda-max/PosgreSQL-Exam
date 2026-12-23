const { Student, Group, StudentProfile, Parent } = require("../models");
const {
  validateStudent,
  validateStudentUpdate,
} = require("../validation/studentsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Group, as: "group" }, { model: StudentProfile, as: "profile" }, { model: Parent, as: "parents" }];
exports.createStudent = async (req, res) => {
  const { error } = validateStudent(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Student.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudents = async (req, res) => {
  try {
    const records = await Student.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const record = await Student.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Student not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateStudent = async (req, res) => {
  const { error } = validateStudentUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Student.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Student not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const record = await Student.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Student not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchStudent = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Student.findAll({
        where: {
        [Op.or]: [
          { first_name: { [Op.iLike]: `%${query}%` } },
          { last_name: { [Op.iLike]: `%${query}%` } },
          { gender: { [Op.iLike]: `%${query}%` } },
          { email: { [Op.iLike]: `%${query}%` } },
          { phone_number: { [Op.iLike]: `%${query}%` } },
          { status: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ group_id: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
