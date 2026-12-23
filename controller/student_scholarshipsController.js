const { StudentScholarship, Student, Scholarship, Semester } = require("../models");
const {
  validateStudentScholarship,
  validateStudentScholarshipUpdate,
} = require("../validation/student_scholarshipsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Student, as: "student" }, { model: Scholarship, as: "scholarship" }, { model: Semester, as: "semester" }];
exports.createStudentScholarship = async (req, res) => {
  const { error } = validateStudentScholarship(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await StudentScholarship.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudentScholarships = async (req, res) => {
  try {
    const records = await StudentScholarship.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudentScholarshipById = async (req, res) => {
  try {
    const record = await StudentScholarship.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("StudentScholarship not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateStudentScholarship = async (req, res) => {
  const { error } = validateStudentScholarshipUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await StudentScholarship.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("StudentScholarship not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteStudentScholarship = async (req, res) => {
  try {
    const record = await StudentScholarship.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("StudentScholarship not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchStudentScholarship = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await StudentScholarship.findAll({ include });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
