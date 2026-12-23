const { Teacher, Department } = require("../models");
const {
  validateTeacher,
  validateTeacherUpdate,
} = require("../validation/teachersValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Department, as: "department" }, { model: Teacher, as: "supervisor" }];
exports.createTeacher = async (req, res) => {
  const { error } = validateTeacher(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Teacher.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTeachers = async (req, res) => {
  try {
    const records = await Teacher.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTeacherById = async (req, res) => {
  try {
    const record = await Teacher.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Teacher not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateTeacher = async (req, res) => {
  const { error } = validateTeacherUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Teacher.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Teacher not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteTeacher = async (req, res) => {
  try {
    const record = await Teacher.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Teacher not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchTeacher = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Teacher.findAll({
        where: {
        [Op.or]: [
          { first_name: { [Op.iLike]: `%${query}%` } },
          { last_name: { [Op.iLike]: `%${query}%` } },
          { academic_degree: { [Op.iLike]: `%${query}%` } },
          { email: { [Op.iLike]: `%${query}%` } },
          { phone_number: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ department_id: Number(query) }, { supervisor_id: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
