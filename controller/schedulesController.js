const { Schedule, CourseOffering, Room } = require("../models");
const {
  validateSchedule,
  validateScheduleUpdate,
} = require("../validation/schedulesValidation.js");
const { Op } = require("sequelize");

const include = [{ model: CourseOffering, as: "offering" }, { model: Room, as: "room" }];
exports.createSchedule = async (req, res) => {
  const { error } = validateSchedule(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Schedule.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getSchedules = async (req, res) => {
  try {
    const records = await Schedule.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getScheduleById = async (req, res) => {
  try {
    const record = await Schedule.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Schedule not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateSchedule = async (req, res) => {
  const { error } = validateScheduleUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Schedule.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Schedule not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteSchedule = async (req, res) => {
  try {
    const record = await Schedule.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Schedule not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchSchedule = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Schedule.findAll({ include });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
