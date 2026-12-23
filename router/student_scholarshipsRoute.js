/**
 * @swagger
 * tags:
 *   name: StudentScholarships
 *   description: StudentScholarships management
 *
 * /api/student_scholarships:
 *   post:
 *     tags: [StudentScholarships]
 *     summary: Create a studentscholarship
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               scholarship_id:
 *                 type: integer
 *                 example: 1
 *               semester_id:
 *                 type: integer
 *                 example: 1
 *               awarded_at:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-01"
 *             required: [student_id, scholarship_id, semester_id, awarded_at]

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
 *     tags: [StudentScholarships]
 *     summary: Get all student_scholarships
 *     responses:
 *       201:
 *         description: List of student_scholarships
 *       500:
 *         description: Server error
 *
 * /api/student_scholarships/search:
 *   get:
 *     tags: [StudentScholarships]
 *     summary: Search student_scholarships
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
 * /api/student_scholarships/{id}:
 *   get:
 *     tags: [StudentScholarships]
 *     summary: Get studentscholarship by ID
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
 *     tags: [StudentScholarships]
 *     summary: Update studentscholarship by ID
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
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               scholarship_id:
 *                 type: integer
 *                 example: 1
 *               semester_id:
 *                 type: integer
 *                 example: 1
 *               awarded_at:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-01"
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
 *     tags: [StudentScholarships]
 *     summary: Delete studentscholarship by ID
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
const student_scholarshipsController = require("../controller/student_scholarshipsController.js");
const express = require("express");
const router = express.Router();

router.post("/student_scholarships", student_scholarshipsController.createStudentScholarship);
router.get("/student_scholarships", student_scholarshipsController.getStudentScholarships);
router.get("/student_scholarships/search", student_scholarshipsController.searchStudentScholarship);
router.get("/student_scholarships/:id", student_scholarshipsController.getStudentScholarshipById);
router.put("/student_scholarships/:id", student_scholarshipsController.updateStudentScholarship);
router.delete("/student_scholarships/:id", student_scholarshipsController.deleteStudentScholarship);

module.exports = router;
