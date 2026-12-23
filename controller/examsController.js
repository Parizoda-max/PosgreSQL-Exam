const { Exam, CourseOffering, Room } = require("../models");
const {
  validateExam,
  validateExamUpdate,
} = require("../validation/examsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: CourseOffering, as: "offering" }, { model: Room, as: "room" }];
exports.createExam = async (req, res) => {
  const { error } = validateExam(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Exam.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getExams = async (req, res) => {
  try {
    const records = await Exam.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getExamById = async (req, res) => {
  try {
    const record = await Exam.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Exam not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateExam = async (req, res) => {
  const { error } = validateExamUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Exam.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Exam not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteExam = async (req, res) => {
  try {
    const record = await Exam.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Exam not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchExam = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Exam.findAll({
        where: {
        [Op.or]: [
          { exam_type: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ offering_id: Number(query) }, { room_id: Number(query) }, { max_score: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
