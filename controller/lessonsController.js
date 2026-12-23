const { Lesson, CourseOffering, Room } = require("../models");
const {
  validateLesson,
  validateLessonUpdate,
} = require("../validation/lessonsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: CourseOffering, as: "offering" }, { model: Room, as: "room" }];
exports.createLesson = async (req, res) => {
  const { error } = validateLesson(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Lesson.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getLessons = async (req, res) => {
  try {
    const records = await Lesson.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getLessonById = async (req, res) => {
  try {
    const record = await Lesson.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Lesson not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateLesson = async (req, res) => {
  const { error } = validateLessonUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Lesson.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Lesson not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteLesson = async (req, res) => {
  try {
    const record = await Lesson.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Lesson not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchLesson = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Lesson.findAll({
        where: {
        [Op.or]: [
          { topic: { [Op.iLike]: `%${query}%` } },
          { lesson_type: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ offering_id: Number(query) }, { room_id: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
