module.exports = (sequelize, DataTypes) => {
  const TuitionPayment = sequelize.define(
    "TuitionPayment",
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
      semester_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      amount: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
      },
      method: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      paid_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
    },
    { tableName: "tuition_payments", timestamps: false },
  );

  TuitionPayment.associate = (models) => {
    TuitionPayment.belongsTo(models.Student, {
      foreignKey: "student_id",
      as: "student",
    });
    TuitionPayment.belongsTo(models.Semester, {
      foreignKey: "semester_id",
      as: "semester",
    });
  };

  return TuitionPayment;
};
