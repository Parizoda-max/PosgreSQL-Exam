module.exports = (sequelize, DataTypes) => {
  const Teacher = sequelize.define(
    "Teacher",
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
      supervisor_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      first_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      last_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      academic_degree: {
        type: DataTypes.STRING(30),
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING(120),
        allowNull: true,
      },
      phone_number: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      hire_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      salary: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: true,
      },
    },
    { tableName: "teachers", timestamps: false },
  );

  Teacher.associate = (models) => {
    Teacher.belongsTo(models.Department, {
      foreignKey: "department_id",
      as: "department",
    });
    Teacher.belongsTo(models.Teacher, {
      foreignKey: "supervisor_id",
      as: "supervisor",
    });
    Teacher.hasMany(models.Teacher, {
      foreignKey: "supervisor_id",
      as: "supervisedTeachers",
    });
    Teacher.hasMany(models.Group, {
      foreignKey: "curator_id",
      as: "curatedGroups",
    });
    Teacher.hasMany(models.CourseOffering, {
      foreignKey: "teacher_id",
      as: "courseOfferings",
    });
  };

  return Teacher;
};
