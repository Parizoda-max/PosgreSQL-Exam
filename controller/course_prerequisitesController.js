const { CoursePrerequisite, Course } = require("../models");
const {
  validateCoursePrerequisite,
  validateCoursePrerequisiteUpdate,
} = require("../validation/course_prerequisitesValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Course, as: "course" }, { model: Course, as: "prerequisite" }];
exports.createCoursePrerequisite = async (req, res) => {
  const { error } = validateCoursePrerequisite(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await CoursePrerequisite.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCoursePrerequisites = async (req, res) => {
  try {
    const records = await CoursePrerequisite.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCoursePrerequisiteById = async (req, res) => {
  try {
    const record = await CoursePrerequisite.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("CoursePrerequisite not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateCoursePrerequisite = async (req, res) => {
  const { error } = validateCoursePrerequisiteUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await CoursePrerequisite.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("CoursePrerequisite not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteCoursePrerequisite = async (req, res) => {
  try {
    const record = await CoursePrerequisite.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("CoursePrerequisite not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchCoursePrerequisite = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await CoursePrerequisite.findAll({ include });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
