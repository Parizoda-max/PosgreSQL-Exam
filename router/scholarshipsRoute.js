/**
 * @swagger
 * tags:
 *   name: Scholarships
 *   description: Scholarships management
 *
 * /api/scholarships:
 *   post:
 *     tags: [Scholarships]
 *     summary: Create a scholarship
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Merit Scholarship"
 *               monthly_amount:
 *                 type: number
 *                 example: 1000000
 *               min_gpa:
 *                 type: number
 *                 example: 3.5
 *             required: [name, monthly_amount, min_gpa]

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
 *     tags: [Scholarships]
 *     summary: Get all scholarships
 *     responses:
 *       201:
 *         description: List of scholarships
 *       500:
 *         description: Server error
 *
 * /api/scholarships/search:
 *   get:
 *     tags: [Scholarships]
 *     summary: Search scholarships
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
 * /api/scholarships/{id}:
 *   get:
 *     tags: [Scholarships]
 *     summary: Get scholarship by ID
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
 *     tags: [Scholarships]
 *     summary: Update scholarship by ID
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
 *               name:
 *                 type: string
 *                 example: "Merit Scholarship"
 *               monthly_amount:
 *                 type: number
 *                 example: 1000000
 *               min_gpa:
 *                 type: number
 *                 example: 3.5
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
 *     tags: [Scholarships]
 *     summary: Delete scholarship by ID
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
const scholarshipsController = require("../controller/scholarshipsController.js");
const express = require("express");
const router = express.Router();

router.post("/scholarships", scholarshipsController.createScholarship);
router.get("/scholarships", scholarshipsController.getScholarships);
router.get("/scholarships/search", scholarshipsController.searchScholarship);
router.get("/scholarships/:id", scholarshipsController.getScholarshipById);
router.put("/scholarships/:id", scholarshipsController.updateScholarship);
router.delete("/scholarships/:id", scholarshipsController.deleteScholarship);

module.exports = router;
