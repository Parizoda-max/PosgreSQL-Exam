const { Submission, Assignment, Student } = require("../models");
const {
  validateSubmission,
  validateSubmissionUpdate,
} = require("../validation/submissionsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Assignment, as: "assignment" }, { model: Student, as: "student" }];
exports.createSubmission = async (req, res) => {
  const { error } = validateSubmission(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Submission.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getSubmissions = async (req, res) => {
  try {
    const records = await Submission.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getSubmissionById = async (req, res) => {
  try {
    const record = await Submission.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Submission not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateSubmission = async (req, res) => {
  const { error } = validateSubmissionUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Submission.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Submission not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteSubmission = async (req, res) => {
  try {
    const record = await Submission.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Submission not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchSubmission = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Submission.findAll({
        where: {
        [Op.or]: [
          { file_url: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ assignment_id: Number(query) }, { student_id: Number(query) }, { score: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
