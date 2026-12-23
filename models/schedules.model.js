module.exports = (sequelize, DataTypes) => {
  const Schedule = sequelize.define(
    "Schedule",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      offering_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      room_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      week_day: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      start_time: {
        type: DataTypes.TIME,
        allowNull: false,
      },
      end_time: {
        type: DataTypes.TIME,
        allowNull: false,
      },
    },
    { tableName: "schedules", timestamps: false },
  );

  Schedule.associate = (models) => {
    Schedule.belongsTo(models.CourseOffering, {
      foreignKey: "offering_id",
      as: "offering",
    });
    Schedule.belongsTo(models.Room, {
      foreignKey: "room_id",
      as: "room",
    });
  };

  return Schedule;
};
