const { Group, Program, Teacher } = require("../models");
const {
  validateGroup,
  validateGroupUpdate,
} = require("../validation/groupsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Program, as: "program" }, { model: Teacher, as: "curator" }];
exports.createGroup = async (req, res) => {
  const { error } = validateGroup(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Group.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getGroups = async (req, res) => {
  try {
    const records = await Group.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getGroupById = async (req, res) => {
  try {
    const record = await Group.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Group not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateGroup = async (req, res) => {
  const { error } = validateGroupUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Group.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Group not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteGroup = async (req, res) => {
  try {
    const record = await Group.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Group not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchGroup = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Group.findAll({
        where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { language: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ program_id: Number(query) }, { curator_id: Number(query) }, { start_year: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
