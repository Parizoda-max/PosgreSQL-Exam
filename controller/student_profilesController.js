const { StudentProfile, Student } = require("../models");
const {
  validateStudentProfile,
  validateStudentProfileUpdate,
} = require("../validation/student_profilesValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Student, as: "student" }];
exports.createStudentProfile = async (req, res) => {
  const { error } = validateStudentProfile(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await StudentProfile.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudentProfiles = async (req, res) => {
  try {
    const records = await StudentProfile.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudentProfileById = async (req, res) => {
  try {
    const record = await StudentProfile.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("StudentProfile not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateStudentProfile = async (req, res) => {
  const { error } = validateStudentProfileUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await StudentProfile.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("StudentProfile not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteStudentProfile = async (req, res) => {
  try {
    const record = await StudentProfile.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("StudentProfile not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchStudentProfile = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await StudentProfile.findAll({
        where: {
        [Op.or]: [
          { passport_series: { [Op.iLike]: `%${query}%` } },
          { home_address: { [Op.iLike]: `%${query}%` } },
          { city: { [Op.iLike]: `%${query}%` } },
          { photo_url: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ student_id: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
