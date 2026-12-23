const { LibraryBook } = require("../models");
const {
  validateLibraryBook,
  validateLibraryBookUpdate,
} = require("../validation/library_booksValidation.js");
const { Op } = require("sequelize");

const include = [];
exports.createLibraryBook = async (req, res) => {
  const { error } = validateLibraryBook(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await LibraryBook.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getLibraryBooks = async (req, res) => {
  try {
    const records = await LibraryBook.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getLibraryBookById = async (req, res) => {
  try {
    const record = await LibraryBook.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("LibraryBook not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateLibraryBook = async (req, res) => {
  const { error } = validateLibraryBookUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await LibraryBook.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("LibraryBook not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteLibraryBook = async (req, res) => {
  try {
    const record = await LibraryBook.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("LibraryBook not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchLibraryBook = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await LibraryBook.findAll({
        where: {
        [Op.or]: [
          { title: { [Op.iLike]: `%${query}%` } },
          { author: { [Op.iLike]: `%${query}%` } },
          { isbn: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ published_year: Number(query) }, { copies_total: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
