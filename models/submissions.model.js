module.exports = (sequelize, DataTypes) => {
  const Submission = sequelize.define(
    "Submission",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      assignment_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      student_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      submitted_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      file_url: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      score: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    { tableName: "submissions", timestamps: false },
  );

  Submission.associate = (models) => {
    Submission.belongsTo(models.Assignment, {
      foreignKey: "assignment_id",
      as: "assignment",
    });
    Submission.belongsTo(models.Student, {
      foreignKey: "student_id",
      as: "student",
    });
  };

  return Submission;
};
