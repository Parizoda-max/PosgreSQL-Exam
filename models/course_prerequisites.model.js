module.exports = (sequelize, DataTypes) => {
  const CoursePrerequisite = sequelize.define(
    "CoursePrerequisite",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      course_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      prerequisite_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    { tableName: "course_prerequisites", timestamps: false },
  );

  CoursePrerequisite.associate = (models) => {
    CoursePrerequisite.belongsTo(models.Course, {
      foreignKey: "course_id",
      as: "course",
    });
    CoursePrerequisite.belongsTo(models.Course, {
      foreignKey: "prerequisite_id",
      as: "prerequisite",
    });
  };

  return CoursePrerequisite;
};
