module.exports = (sequelize, DataTypes) => {
  const Room = sequelize.define(
    "Room",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      building_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      room_number: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      capacity: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      room_type: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      has_projector: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
    },
    { tableName: "rooms", timestamps: false },
  );

  Room.associate = (models) => {
    Room.belongsTo(models.Building, {
      foreignKey: "building_id",
      as: "building",
    });
    Room.hasMany(models.Schedule, {
      foreignKey: "room_id",
      as: "schedules",
    });
    Room.hasMany(models.Lesson, {
      foreignKey: "room_id",
      as: "lessons",
    });
    Room.hasMany(models.Exam, {
      foreignKey: "room_id",
      as: "exams",
    });
  };

  return Room;
};
