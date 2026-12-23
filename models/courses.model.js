module.exports = (sequelize, DataTypes) => {
  const Course = sequelize.define(
    "Course",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      department_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      code: {
        type: DataTypes.STRING(15),
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(120),
        allowNull: false,
      },
      credits: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    { tableName: "courses", timestamps: false },
  );

  Course.associate = (models) => {
    Course.belongsTo(models.Department, {
      foreignKey: "department_id",
      as: "department",
    });
    Course.hasMany(models.CourseOffering, {
      foreignKey: "course_id",
      as: "offerings",
    });
    Course.hasMany(models.CoursePrerequisite, {
      foreignKey: "course_id",
      as: "prerequisiteLinks",
    });
    Course.hasMany(models.CoursePrerequisite, {
      foreignKey: "prerequisite_id",
      as: "requiredForLinks",
    });
    Course.belongsToMany(models.Course, {
      through: models.CoursePrerequisite,
      foreignKey: "course_id",
      otherKey: "prerequisite_id",
      as: "prerequisites",
    });
    Course.belongsToMany(models.Course, {
      through: models.CoursePrerequisite,
      foreignKey: "prerequisite_id",
      otherKey: "course_id",
      as: "requiredFor",
    });
  };

  return Course;
};
