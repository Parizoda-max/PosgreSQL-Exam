module.exports = (sequelize, DataTypes) => {
  const Lesson = sequelize.define(
    "Lesson",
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
      lesson_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      topic: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      lesson_type: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
    },
    { tableName: "lessons", timestamps: false },
  );

  Lesson.associate = (models) => {
    Lesson.belongsTo(models.CourseOffering, {
      foreignKey: "offering_id",
      as: "offering",
    });
    Lesson.belongsTo(models.Room, {
      foreignKey: "room_id",
      as: "room",
    });
    Lesson.hasMany(models.Attendance, {
      foreignKey: "lesson_id",
      as: "attendanceRecords",
    });
  };

  return Lesson;
};
