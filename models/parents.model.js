module.exports = (sequelize, DataTypes) => {
  const Parent = sequelize.define(
    "Parent",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      first_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      last_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      phone_number: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      workplace: {
        type: DataTypes.STRING(120),
        allowNull: true,
      },
    },
    { tableName: "parents", timestamps: false },
  );

  Parent.associate = (models) => {
    Parent.hasMany(models.StudentParent, {
      foreignKey: "parent_id",
      as: "studentLinks",
    });
    Parent.belongsToMany(models.Student, {
      through: models.StudentParent,
      foreignKey: "parent_id",
      otherKey: "student_id",
      as: "students",
    });
  };

  return Parent;
};
