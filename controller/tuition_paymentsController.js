const { TuitionPayment, Student, Semester } = require("../models");
const {
  validateTuitionPayment,
  validateTuitionPaymentUpdate,
} = require("../validation/tuition_paymentsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Student, as: "student" }, { model: Semester, as: "semester" }];
exports.createTuitionPayment = async (req, res) => {
  const { error } = validateTuitionPayment(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await TuitionPayment.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTuitionPayments = async (req, res) => {
  try {
    const records = await TuitionPayment.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTuitionPaymentById = async (req, res) => {
  try {
    const record = await TuitionPayment.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("TuitionPayment not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateTuitionPayment = async (req, res) => {
  const { error } = validateTuitionPaymentUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await TuitionPayment.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("TuitionPayment not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteTuitionPayment = async (req, res) => {
  try {
    const record = await TuitionPayment.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("TuitionPayment not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchTuitionPayment = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await TuitionPayment.findAll({
        where: {
        [Op.or]: [
          { method: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ student_id: Number(query) }, { semester_id: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
