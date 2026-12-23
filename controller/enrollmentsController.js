const { Enrollment, Student, CourseOffering } = require("../models");
const {
  validateEnrollment,
  validateEnrollmentUpdate,
} = require("../validation/enrollmentsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Student, as: "student" }, { model: CourseOffering, as: "offering" }];
exports.createEnrollment = async (req, res) => {
  const { error } = validateEnrollment(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Enrollment.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getEnrollments = async (req, res) => {
  try {
    const records = await Enrollment.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getEnrollmentById = async (req, res) => {
  try {
    const record = await Enrollment.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Enrollment not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateEnrollment = async (req, res) => {
  const { error } = validateEnrollmentUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Enrollment.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Enrollment not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteEnrollment = async (req, res) => {
  try {
    const record = await Enrollment.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Enrollment not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchEnrollment = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Enrollment.findAll({ include });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
