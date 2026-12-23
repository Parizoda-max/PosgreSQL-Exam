/**
 * @swagger
 * tags:
 *   name: BookLoans
 *   description: BookLoans management
 *
 * /api/book_loans:
 *   post:
 *     tags: [BookLoans]
 *     summary: Create a bookloan
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               book_id:
 *                 type: integer
 *                 example: 1
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               borrowed_at:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-01"
 *               due_date:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-15"
 *               returned_at:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-10"
 *             required: [book_id, student_id, borrowed_at, due_date]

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
 *     tags: [BookLoans]
 *     summary: Get all book_loans
 *     responses:
 *       201:
 *         description: List of book_loans
 *       500:
 *         description: Server error
 *
 * /api/book_loans/search:
 *   get:
 *     tags: [BookLoans]
 *     summary: Search book_loans
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *           example: "1"
 *     responses:
 *       200:
 *         description: Matching records
 *       400:
 *         description: Search query is required
 *
 * /api/book_loans/{id}:
 *   get:
 *     tags: [BookLoans]
 *     summary: Get bookloan by ID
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
 *     tags: [BookLoans]
 *     summary: Update bookloan by ID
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
 *               book_id:
 *                 type: integer
 *                 example: 1
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               borrowed_at:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-01"
 *               due_date:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-15"
 *               returned_at:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-10"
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
 *     tags: [BookLoans]
 *     summary: Delete bookloan by ID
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
const book_loansController = require("../controller/book_loansController.js");
const express = require("express");
const router = express.Router();

router.post("/book_loans", book_loansController.createBookLoan);
router.get("/book_loans", book_loansController.getBookLoans);
router.get("/book_loans/search", book_loansController.searchBookLoan);
router.get("/book_loans/:id", book_loansController.getBookLoanById);
router.put("/book_loans/:id", book_loansController.updateBookLoan);
router.delete("/book_loans/:id", book_loansController.deleteBookLoan);

module.exports = router;
