module.exports = (sequelize, DataTypes) => {
  const StudentProfile = sequelize.define(
    "StudentProfile",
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
      passport_series: {
        type: DataTypes.STRING(12),
        allowNull: true,
      },
      home_address: {
        type: DataTypes.STRING(200),
        allowNull: true,
      },
      city: {
        type: DataTypes.STRING(60),
        allowNull: true,
      },
      has_dormitory: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      photo_url: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
    },
    { tableName: "student_profiles", timestamps: false },
  );

  StudentProfile.associate = (models) => {
    StudentProfile.belongsTo(models.Student, {
      foreignKey: "student_id",
      as: "student",
    });
  };

  return StudentProfile;
};
