module.exports = (sequelize, DataTypes) => {
  const Department = sequelize.define(
    "Department",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      faculty_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      phone_number: {
        type: DataTypes.STRING(20),
      },
    },
    {
      tableName: "departments",
      timestamps: false,
    },
  );

  Department.associate = (models) => {
    Department.belongsTo(models.Faculty, {
      foreignKey: "faculty_id",
      as: "faculty",
    });
  };

  return Department;
};
