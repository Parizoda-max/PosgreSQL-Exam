const { Department, Faculty } = require("../models");
const {
  validateDepartment,
  validateDepartmentUpdate,
} = require("../validation/departmentsValidation");
const { Op } = require("sequelize");

const include = [{ model: Faculty, as: "faculty" }];

exports.createDepartment = async (req, res) => {
  const { error } = validateDepartment(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const faculty = await Faculty.findByPk(req.body.faculty_id);
    if (!faculty) return res.status(404).send("Faculty not found");

    const department = await Department.create(req.body);
    await department.reload({ include });
    res.status(201).send(department);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getDepartments = async (req, res) => {
  try {
    const departments = await Department.findAll({ include });
    res.status(201).send(departments);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getDepartmentById = async (req, res) => {
  try {
    const department = await Department.findByPk(req.params.id, { include });
    if (!department) return res.status(404).send("Department not found");
    res.status(201).send(department);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateDepartment = async (req, res) => {
  const { error } = validateDepartmentUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const department = await Department.findByPk(req.params.id, { include });
    if (!department) return res.status(404).send("Department not found");

    if (req.body.faculty_id) {
      const faculty = await Faculty.findByPk(req.body.faculty_id);
      if (!faculty) return res.status(404).send("Faculty not found");
    }

    await department.update(req.body);
    await department.reload({ include });
    res.status(201).send(department);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findByPk(req.params.id);
    if (!department) return res.status(404).send("Department not found");

    const departmentData = department.toJSON();

    await department.destroy();
    res.status(201).send(departmentData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchDepartment = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const departments = await Department.findAll({
      where: { name: { [Op.iLike]: `%${query}%` } },
      include,
    });

    res.status(200).send(departments);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
