const { Course, Department } = require("../models");
const {
  validateCourse,
  validateCourseUpdate,
} = require("../validation/coursesValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Department, as: "department" }, { model: Course, as: "prerequisites" }, { model: Course, as: "requiredFor" }];
exports.createCourse = async (req, res) => {
  const { error } = validateCourse(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Course.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCourses = async (req, res) => {
  try {
    const records = await Course.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const record = await Course.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Course not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateCourse = async (req, res) => {
  const { error } = validateCourseUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Course.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Course not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const record = await Course.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Course not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchCourse = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Course.findAll({
        where: {
        [Op.or]: [
          { code: { [Op.iLike]: `%${query}%` } },
          { name: { [Op.iLike]: `%${query}%` } },
          { description: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ department_id: Number(query) }, { credits: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
