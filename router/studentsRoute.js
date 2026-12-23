/**
 * @swagger
 * tags:
 *   name: Students
 *   description: Students management
 *
 * /api/students:
 *   post:
 *     tags: [Students]
 *     summary: Create a student
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               group_id:
 *                 type: integer
 *                 example: 1
 *               first_name:
 *                 type: string
 *                 example: "Ali"
 *               last_name:
 *                 type: string
 *                 example: "Valiyev"
 *               birth_date:
 *                 type: string
 *                 format: date
 *                 example: "2000-01-15"
 *               gender:
 *                 type: string
 *                 example: "male"
 *               email:
 *                 type: string
 *                 example: "ali@example.com"
 *               phone_number:
 *                 type: string
 *                 example: "+998901234567"
 *               enrolled_at:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-01"
 *               status:
 *                 type: string
 *                 example: "active"
 *             required: [group_id, first_name, last_name, birth_date, gender, enrolled_at, status]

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
 *     tags: [Students]
 *     summary: Get all students
 *     responses:
 *       201:
 *         description: List of students
 *       500:
 *         description: Server error
 *
 * /api/students/search:
 *   get:
 *     tags: [Students]
 *     summary: Search students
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
 * /api/students/{id}:
 *   get:
 *     tags: [Students]
 *     summary: Get student by ID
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
 *     tags: [Students]
 *     summary: Update student by ID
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
 *               group_id:
 *                 type: integer
 *                 example: 1
 *               first_name:
 *                 type: string
 *                 example: "Ali"
 *               last_name:
 *                 type: string
 *                 example: "Valiyev"
 *               birth_date:
 *                 type: string
 *                 format: date
 *                 example: "2000-01-15"
 *               gender:
 *                 type: string
 *                 example: "male"
 *               email:
 *                 type: string
 *                 example: "ali@example.com"
 *               phone_number:
 *                 type: string
 *                 example: "+998901234567"
 *               enrolled_at:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-01"
 *               status:
 *                 type: string
 *                 example: "active"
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
 *     tags: [Students]
 *     summary: Delete student by ID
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
const studentsController = require("../controller/studentsController.js");
const express = require("express");
const router = express.Router();

router.post("/students", studentsController.createStudent);
router.get("/students", studentsController.getStudents);
router.get("/students/search", studentsController.searchStudent);
router.get("/students/:id", studentsController.getStudentById);
router.put("/students/:id", studentsController.updateStudent);
router.delete("/students/:id", studentsController.deleteStudent);

module.exports = router;
