module.exports = (sequelize, DataTypes) => {
  const Building = sequelize.define(
    "Building",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(80),
        allowNull: false,
      },
      address: {
        type: DataTypes.STRING(150),
        allowNull: true,
      },
      floors: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    { tableName: "buildings", timestamps: false },
  );

  Building.associate = (models) => {
    Building.hasMany(models.Room, {
      foreignKey: "building_id",
      as: "rooms",
    });
  };

  return Building;
};
