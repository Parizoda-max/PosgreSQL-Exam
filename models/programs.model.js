module.exports = (sequelize, DataTypes) => {
  const Program = sequelize.define(
    "Program",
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
      name: {
        type: DataTypes.STRING(120),
        allowNull: false,
      },
      degree_level: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      duration_years: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      yearly_fee: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
      },
    },
    { tableName: "programs", timestamps: false },
  );

  Program.associate = (models) => {
    Program.belongsTo(models.Department, {
      foreignKey: "department_id",
      as: "department",
    });
    Program.hasMany(models.Group, {
      foreignKey: "program_id",
      as: "groups",
    });
  };

  return Program;
};
