/**
 * @swagger
 * tags:
 *   name: Submissions
 *   description: Submissions management
 *
 * /api/submissions:
 *   post:
 *     tags: [Submissions]
 *     summary: Create a submission
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               assignment_id:
 *                 type: integer
 *                 example: 1
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               submitted_at:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-09-01T09:00:00Z"
 *               file_url:
 *                 type: string
 *                 example: "https://example.com/file.pdf"
 *               score:
 *                 type: integer
 *                 example: 90
 *             required: [assignment_id, student_id, submitted_at, file_url]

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
 *     tags: [Submissions]
 *     summary: Get all submissions
 *     responses:
 *       201:
 *         description: List of submissions
 *       500:
 *         description: Server error
 *
 * /api/submissions/search:
 *   get:
 *     tags: [Submissions]
 *     summary: Search submissions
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
 * /api/submissions/{id}:
 *   get:
 *     tags: [Submissions]
 *     summary: Get submission by ID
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
 *     tags: [Submissions]
 *     summary: Update submission by ID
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
 *               assignment_id:
 *                 type: integer
 *                 example: 1
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               submitted_at:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-09-01T09:00:00Z"
 *               file_url:
 *                 type: string
 *                 example: "https://example.com/file.pdf"
 *               score:
 *                 type: integer
 *                 example: 90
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
 *     tags: [Submissions]
 *     summary: Delete submission by ID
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
const submissionsController = require("../controller/submissionsController.js");
const express = require("express");
const router = express.Router();

router.post("/submissions", submissionsController.createSubmission);
router.get("/submissions", submissionsController.getSubmissions);
router.get("/submissions/search", submissionsController.searchSubmission);
router.get("/submissions/:id", submissionsController.getSubmissionById);
router.put("/submissions/:id", submissionsController.updateSubmission);
router.delete("/submissions/:id", submissionsController.deleteSubmission);

module.exports = router;
