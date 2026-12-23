module.exports = (sequelize, DataTypes) => {
  const Attendance = sequelize.define(
    "Attendance",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      lesson_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      student_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      is_present: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      reason: {
        type: DataTypes.STRING(150),
        allowNull: true,
      },
    },
    { tableName: "attendance", timestamps: false },
  );

  Attendance.associate = (models) => {
    Attendance.belongsTo(models.Lesson, {
      foreignKey: "lesson_id",
      as: "lesson",
    });
    Attendance.belongsTo(models.Student, {
      foreignKey: "student_id",
      as: "student",
    });
  };

  return Attendance;
};
