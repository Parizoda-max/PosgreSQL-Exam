/**
 * @swagger
 * tags:
 *   name: ExamResults
 *   description: ExamResults management
 *
 * /api/exam_results:
 *   post:
 *     tags: [ExamResults]
 *     summary: Create a examresult
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               exam_id:
 *                 type: integer
 *                 example: 1
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               score:
 *                 type: integer
 *                 example: 90
 *               is_retake:
 *                 type: boolean
 *                 example: false
 *             required: [exam_id, student_id, score, is_retake]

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
 *     tags: [ExamResults]
 *     summary: Get all exam_results
 *     responses:
 *       201:
 *         description: List of exam_results
 *       500:
 *         description: Server error
 *
 * /api/exam_results/search:
 *   get:
 *     tags: [ExamResults]
 *     summary: Search exam_results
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
 * /api/exam_results/{id}:
 *   get:
 *     tags: [ExamResults]
 *     summary: Get examresult by ID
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
 *     tags: [ExamResults]
 *     summary: Update examresult by ID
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
 *               exam_id:
 *                 type: integer
 *                 example: 1
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               score:
 *                 type: integer
 *                 example: 90
 *               is_retake:
 *                 type: boolean
 *                 example: false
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
 *     tags: [ExamResults]
 *     summary: Delete examresult by ID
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
const exam_resultsController = require("../controller/exam_resultsController.js");
const express = require("express");
const router = express.Router();

router.post("/exam_results", exam_resultsController.createExamResult);
router.get("/exam_results", exam_resultsController.getExamResults);
router.get("/exam_results/search", exam_resultsController.searchExamResult);
router.get("/exam_results/:id", exam_resultsController.getExamResultById);
router.put("/exam_results/:id", exam_resultsController.updateExamResult);
router.delete("/exam_results/:id", exam_resultsController.deleteExamResult);

module.exports = router;
