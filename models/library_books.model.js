module.exports = (sequelize, DataTypes) => {
  const LibraryBook = sequelize.define(
    "LibraryBook",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      author: {
        type: DataTypes.STRING(120),
        allowNull: false,
      },
      isbn: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      published_year: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      copies_total: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    { tableName: "library_books", timestamps: false },
  );

  LibraryBook.associate = (models) => {
    LibraryBook.hasMany(models.BookLoan, {
      foreignKey: "book_id",
      as: "loans",
    });
  };

  return LibraryBook;
};
