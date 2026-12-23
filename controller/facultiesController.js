const { Faculty, Department } = require("../models");
const {
  validateFaculty,
  validateFacultyUpdate,
} = require("../validation/facultiesValidation");
const { Op } = require("sequelize");

const include = [{ model: Department, as: "departments" }];

exports.createFaculty = async (req, res) => {
  const { error } = validateFaculty(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const faculty = await Faculty.create(req.body);
    await faculty.reload({ include });
    res.status(201).send(faculty);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getFaculties = async (req, res) => {
  try {
    const faculties = await Faculty.findAll({ include });
    res.status(201).send(faculties);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getFacultyById = async (req, res) => {
  try {
    const faculty = await Faculty.findByPk(req.params.id, { include });
    if (!faculty) return res.status(404).send("Faculty not found");
    res.status(201).send(faculty);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateFaculty = async (req, res) => {
  const { error } = validateFacultyUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const faculty = await Faculty.findByPk(req.params.id, { include });
    if (!faculty) return res.status(404).send("Faculty not found");
    await faculty.update(req.body);
    await faculty.reload({ include });
    res.status(201).send(faculty);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByPk(req.params.id, { include });
    if (!faculty) return res.status(404).send("Faculty not found");

    const facultyData = faculty.toJSON();

    await faculty.destroy();
    res.status(201).send(facultyData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchFaculty = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const faculties = await Faculty.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { dean_name: { [Op.iLike]: `%${query}%` } },
        ],
      },
      include,
    });

    res.status(200).send(faculties);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
