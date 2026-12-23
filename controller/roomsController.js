const { Room, Building } = require("../models");
const {
  validateRoom,
  validateRoomUpdate,
} = require("../validation/roomsValidation.js");
const { Op } = require("sequelize");

const include = [{ model: Building, as: "building" }];
exports.createRoom = async (req, res) => {
  const { error } = validateRoom(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Room.create(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getRooms = async (req, res) => {
  try {
    const records = await Room.findAll({ include });
    res.status(201).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getRoomById = async (req, res) => {
  try {
    const record = await Room.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Room not found");
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateRoom = async (req, res) => {
  const { error } = validateRoomUpdate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const record = await Room.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Room not found");

    await record.update(req.body);
    await record.reload({ include });
    res.status(201).send(record);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteRoom = async (req, res) => {
  try {
    const record = await Room.findByPk(req.params.id, { include });
    if (!record) return res.status(404).send("Room not found");

    const recordData = record.toJSON();
    await record.destroy();
    res.status(201).send(recordData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchRoom = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
      const records = await Room.findAll({
        where: {
        [Op.or]: [
          { room_number: { [Op.iLike]: `%${query}%` } },
          { room_type: { [Op.iLike]: `%${query}%` } },
          ...(Number.isInteger(Number(query)) ? [{ building_id: Number(query) }, { capacity: Number(query) }] : []),
        ],
      },
        include,
      });
    res.status(200).send(records);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
