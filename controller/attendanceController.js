const { Attendance, Lesson, Student } = require("../models");
const {
  validateAttendance,
  validateAttendanceUpdate,
} = require("../validation/attendanceValidation.js");
const { Op } = require("sequelize");

const include = [
  { model: Lesson, as: "lesson" },
  { model: Student, as: "student" },
];
exports.createAttendance = async (req, res) => {
  const { error } = validateAttendance(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Attendance.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAttendance = async (req, res) => {
  try {
    const records = await Attendance.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAttendanceById = async (req, res) => {
  try {
    const record = await Attendance.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Attendance not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateAttendance = async (req, res) => {
  const { error } = validateAttendanceUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Attendance.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Attendance not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteAttendance = async (req, res) => {
  try {
    const record = await Attendance.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Attendance not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchAttendance = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const records = await Attendance.findAll({
      where: { reason: { [Op.iLike]: `%${query}%` } },
      include,
    });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
