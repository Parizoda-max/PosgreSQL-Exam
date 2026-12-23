const { BookLoan, LibraryBook, Student } = require("../models");
const {
  validateBookLoan,
  validateBookLoanUpdate,
} = require("../validation/book_loansValidation.js");
const { Op } = require("sequelize");

const include = [{ model: LibraryBook, as: "book" }, { model: Student, as: "student" }];
exports.createBookLoan = async (req, res) => {
  const { error } = validateBookLoan(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await BookLoan.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getBookLoans = async (req, res) => {
  try {
    const records = await BookLoan.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getBookLoanById = async (req, res) => {
  try {
    const record = await BookLoan.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("BookLoan not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateBookLoan = async (req, res) => {
  const { error } = validateBookLoanUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await BookLoan.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("BookLoan not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteBookLoan = async (req, res) => {
  try {
    const record = await BookLoan.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("BookLoan not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchBookLoan = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await BookLoan.findAll({ include });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
