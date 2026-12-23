const { Building } = require("../models");
const {
  validateBuilding,
  validateBuildingUpdate,
} = require("../validation/buildingsValidation.js");
const { Op } = require("sequelize");

const include = [];
exports.createBuilding = async (req, res) => {
  const { error } = validateBuilding(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Building.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getBuildings = async (req, res) => {
  try {
    const records = await Building.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getBuildingById = async (req, res) => {
  try {
    const record = await Building.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Building not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateBuilding = async (req, res) => {
  const { error } = validateBuildingUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Building.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Building not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteBuilding = async (req, res) => {
  try {
    const record = await Building.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Building not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchBuilding = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Building.findAll({
        where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { address: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ floors: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
