module.exports = (sequelize, DataTypes) => {
  const ExamResult = sequelize.define(
    "ExamResult",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      exam_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      student_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      score: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      is_retake: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
    },
    { tableName: "exam_results", timestamps: false },
  );

  ExamResult.associate = (models) => {
    ExamResult.belongsTo(models.Exam, {
      foreignKey: "exam_id",
      as: "exam",
    });
    ExamResult.belongsTo(models.Student, {
      foreignKey: "student_id",
      as: "student",
    });
  };

  return ExamResult;
};
