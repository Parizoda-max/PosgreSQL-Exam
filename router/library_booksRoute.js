/**
 * @swagger
 * tags:
 *   name: LibraryBooks
 *   description: LibraryBooks management
 *
 * /api/library_books:
 *   post:
 *     tags: [LibraryBooks]
 *     summary: Create a librarybook
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Course assignment"
 *               author:
 *                 type: string
 *                 example: "A. Author"
 *               isbn:
 *                 type: string
 *                 example: "9780131103627"
 *               published_year:
 *                 type: integer
 *                 example: 2020
 *               copies_total:
 *                 type: integer
 *                 example: 10
 *             required: [title, author, isbn, copies_total]

 *     responses:
 *       201:
 *         description: Record created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 *   get:
 *     tags: [LibraryBooks]
 *     summary: Get all library_books
 *     responses:
 *       201:
 *         description: List of library_books
 *       500:
 *         description: Server error
 *
 * /api/library_books/search:
 *   get:
 *     tags: [LibraryBooks]
 *     summary: Search library_books
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *           example: "Example"
 *     responses:
 *       200:
 *         description: Matching records
 *       400:
 *         description: Search query is required
 *
 * /api/library_books/{id}:
 *   get:
 *     tags: [LibraryBooks]
 *     summary: Get librarybook by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       201:
 *         description: Record details
 *       404:
 *         description: Record not found
 *   put:
 *     tags: [LibraryBooks]
 *     summary: Update librarybook by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Course assignment"
 *               author:
 *                 type: string
 *                 example: "A. Author"
 *               isbn:
 *                 type: string
 *                 example: "9780131103627"
 *               published_year:
 *                 type: integer
 *                 example: 2020
 *               copies_total:
 *                 type: integer
 *                 example: 10
 *     responses:
 *       201:
 *         description: Record updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 *   delete:
 *     tags: [LibraryBooks]
 *     summary: Delete librarybook by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       201:
 *         description: Record deleted
 *       404:
 *         description: Record not found
 */
const library_booksController = require("../controller/library_booksController.js");
const express = require("express");
const router = express.Router();

router.post("/library_books", library_booksController.createLibraryBook);
router.get("/library_books", library_booksController.getLibraryBooks);
router.get("/library_books/search", library_booksController.searchLibraryBook);
router.get("/library_books/:id", library_booksController.getLibraryBookById);
router.put("/library_books/:id", library_booksController.updateLibraryBook);
router.delete("/library_books/:id", library_booksController.deleteLibraryBook);

module.exports = router;
