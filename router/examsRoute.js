/**
 * @swagger
 * tags:
 *   name: Exams
 *   description: Exams management
 *
 * /api/exams:
 *   post:
 *     tags: [Exams]
 *     summary: Create a exam
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               offering_id:
 *                 type: integer
 *                 example: 1
 *               room_id:
 *                 type: integer
 *                 example: 1
 *               exam_type:
 *                 type: string
 *                 example: "midterm"
 *               exam_date:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-09-01T09:00:00Z"
 *               max_score:
 *                 type: integer
 *                 example: 100
 *             required: [offering_id, room_id, exam_type, exam_date, max_score]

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
 *     tags: [Exams]
 *     summary: Get all exams
 *     responses:
 *       201:
 *         description: List of exams
 *       500:
 *         description: Server error
 *
 * /api/exams/search:
 *   get:
 *     tags: [Exams]
 *     summary: Search exams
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
 * /api/exams/{id}:
 *   get:
 *     tags: [Exams]
 *     summary: Get exam by ID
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
 *     tags: [Exams]
 *     summary: Update exam by ID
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
 *               offering_id:
 *                 type: integer
 *                 example: 1
 *               room_id:
 *                 type: integer
 *                 example: 1
 *               exam_type:
 *                 type: string
 *                 example: "midterm"
 *               exam_date:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-09-01T09:00:00Z"
 *               max_score:
 *                 type: integer
 *                 example: 100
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
 *     tags: [Exams]
 *     summary: Delete exam by ID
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
const examsController = require("../controller/examsController.js");
const express = require("express");
const router = express.Router();

router.post("/exams", examsController.createExam);
router.get("/exams", examsController.getExams);
router.get("/exams/search", examsController.searchExam);
router.get("/exams/:id", examsController.getExamById);
router.put("/exams/:id", examsController.updateExam);
router.delete("/exams/:id", examsController.deleteExam);

module.exports = router;
