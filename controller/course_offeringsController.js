const { CourseOffering, Course, Semester, Teacher } = require("../models");
const {
  validateCourseOffering,
  validateCourseOfferingUpdate,
} = require("../validation/course_offeringsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Course, as: "course" }, { model: Semester, as: "semester" }, { model: Teacher, as: "teacher" }];
exports.createCourseOffering = async (req, res) => {
  const { error } = validateCourseOffering(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await CourseOffering.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCourseOfferings = async (req, res) => {
  try {
    const records = await CourseOffering.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCourseOfferingById = async (req, res) => {
  try {
    const record = await CourseOffering.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("CourseOffering not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateCourseOffering = async (req, res) => {
  const { error } = validateCourseOfferingUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await CourseOffering.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("CourseOffering not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteCourseOffering = async (req, res) => {
  try {
    const record = await CourseOffering.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("CourseOffering not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchCourseOffering = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await CourseOffering.findAll({ include });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
