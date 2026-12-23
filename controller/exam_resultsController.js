const { ExamResult, Exam, Student } = require("../models");
const {
  validateExamResult,
  validateExamResultUpdate,
} = require("../validation/exam_resultsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Exam, as: "exam" }, { model: Student, as: "student" }];
exports.createExamResult = async (req, res) => {
  const { error } = validateExamResult(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await ExamResult.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getExamResults = async (req, res) => {
  try {
    const records = await ExamResult.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getExamResultById = async (req, res) => {
  try {
    const record = await ExamResult.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("ExamResult not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateExamResult = async (req, res) => {
  const { error } = validateExamResultUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await ExamResult.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("ExamResult not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteExamResult = async (req, res) => {
  try {
    const record = await ExamResult.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("ExamResult not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchExamResult = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await ExamResult.findAll({ include });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
