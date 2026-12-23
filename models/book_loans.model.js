module.exports = (sequelize, DataTypes) => {
  const BookLoan = sequelize.define(
    "BookLoan",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      book_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      student_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      borrowed_at: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      due_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      returned_at: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
    },
    { tableName: "book_loans", timestamps: false },
  );

  BookLoan.associate = (models) => {
    BookLoan.belongsTo(models.LibraryBook, {
      foreignKey: "book_id",
      as: "book",
    });
    BookLoan.belongsTo(models.Student, {
      foreignKey: "student_id",
      as: "student",
    });
  };

  return BookLoan;
};
