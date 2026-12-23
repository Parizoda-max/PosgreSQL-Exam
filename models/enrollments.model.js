module.exports = (sequelize, DataTypes) => {
  const Enrollment = sequelize.define(
    "Enrollment",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      student_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      offering_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      enrolled_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      final_grade: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    { tableName: "enrollments", timestamps: false },
  );

  Enrollment.associate = (models) => {
    Enrollment.belongsTo(models.Student, {
      foreignKey: "student_id",
      as: "student",
    });
    Enrollment.belongsTo(models.CourseOffering, {
      foreignKey: "offering_id",
      as: "offering",
    });
  };

  return Enrollment;
};
