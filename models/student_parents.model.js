module.exports = (sequelize, DataTypes) => {
  const StudentParent = sequelize.define(
    "StudentParent",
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
      parent_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      relation: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
    },
    { tableName: "student_parents", timestamps: false },
  );

  StudentParent.associate = (models) => {
    StudentParent.belongsTo(models.Student, {
      foreignKey: "student_id",
      as: "student",
    });
    StudentParent.belongsTo(models.Parent, {
      foreignKey: "parent_id",
      as: "parent",
    });
  };

  return StudentParent;
};
