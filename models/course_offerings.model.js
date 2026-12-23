module.exports = (sequelize, DataTypes) => {
  const CourseOffering = sequelize.define(
    "CourseOffering",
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
      semester_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      teacher_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      max_students: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    { tableName: "course_offerings", timestamps: false },
  );

  CourseOffering.associate = (models) => {
    CourseOffering.belongsTo(models.Course, {
      foreignKey: "course_id",
      as: "course",
    });
    CourseOffering.belongsTo(models.Semester, {
      foreignKey: "semester_id",
      as: "semester",
    });
    CourseOffering.belongsTo(models.Teacher, {
      foreignKey: "teacher_id",
      as: "teacher",
    });
    CourseOffering.hasMany(models.Enrollment, {
      foreignKey: "offering_id",
      as: "enrollments",
    });
    CourseOffering.hasMany(models.Schedule, {
      foreignKey: "offering_id",
      as: "schedules",
    });
    CourseOffering.hasMany(models.Lesson, {
      foreignKey: "offering_id",
      as: "lessons",
    });
    CourseOffering.hasMany(models.Assignment, {
      foreignKey: "offering_id",
      as: "assignments",
    });
    CourseOffering.hasMany(models.Exam, {
      foreignKey: "offering_id",
      as: "exams",
    });
  };

  return CourseOffering;
};
