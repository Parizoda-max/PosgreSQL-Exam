module.exports = (sequelize, DataTypes) => {
  const Student = sequelize.define(
    "Student",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      group_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      first_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      last_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      birth_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      gender: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(120),
        allowNull: true,
      },
      phone_number: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      enrolled_at: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      status: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
    },
    { tableName: "students", timestamps: false },
  );

  Student.associate = (models) => {
    Student.belongsTo(models.Group, {
      foreignKey: "group_id",
      as: "group",
    });
    Student.hasOne(models.StudentProfile, {
      foreignKey: "student_id",
      as: "profile",
    });
    Student.hasMany(models.StudentParent, {
      foreignKey: "student_id",
      as: "parentLinks",
    });
    Student.hasMany(models.Enrollment, {
      foreignKey: "student_id",
      as: "enrollments",
    });
    Student.hasMany(models.Attendance, {
      foreignKey: "student_id",
      as: "attendanceRecords",
    });
    Student.hasMany(models.Submission, {
      foreignKey: "student_id",
      as: "submissions",
    });
    Student.hasMany(models.ExamResult, {
      foreignKey: "student_id",
      as: "examResults",
    });
    Student.hasMany(models.StudentScholarship, {
      foreignKey: "student_id",
      as: "scholarships",
    });
    Student.hasMany(models.TuitionPayment, {
      foreignKey: "student_id",
      as: "tuitionPayments",
    });
    Student.hasMany(models.BookLoan, {
      foreignKey: "student_id",
      as: "bookLoans",
    });
    Student.belongsToMany(models.Parent, {
      through: models.StudentParent,
      foreignKey: "student_id",
      otherKey: "parent_id",
      as: "parents",
    });
  };

  return Student;
};
