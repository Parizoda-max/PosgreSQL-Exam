/**
 * @swagger
 * tags:
 *   name: Teachers
 *   description: Teachers management
 *
 * /api/teachers:
 *   post:
 *     tags: [Teachers]
 *     summary: Create a teacher
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               department_id:
 *                 type: integer
 *                 example: 1
 *               supervisor_id:
 *                 type: integer
 *                 nullable: true
 *                 example: null
 *               first_name:
 *                 type: string
 *                 example: "Ali"
 *               last_name:
 *                 type: string
 *                 example: "Valiyev"
 *               academic_degree:
 *                 type: string
 *                 example: "PhD"
 *               email:
 *                 type: string
 *                 example: "ali@example.com"
 *               phone_number:
 *                 type: string
 *                 example: "+998901234567"
 *               hire_date:
 *                 type: string
 *                 format: date
 *                 example: "2020-09-01"
 *               salary:
 *                 type: number
 *                 example: 8000000
 *             required: [department_id, first_name, last_name]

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
 *     tags: [Teachers]
 *     summary: Get all teachers
 *     responses:
 *       201:
 *         description: List of teachers
 *       500:
 *         description: Server error
 *
 * /api/teachers/search:
 *   get:
 *     tags: [Teachers]
 *     summary: Search teachers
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
 * /api/teachers/{id}:
 *   get:
 *     tags: [Teachers]
 *     summary: Get teacher by ID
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
 *     tags: [Teachers]
 *     summary: Update teacher by ID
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
 *               department_id:
 *                 type: integer
 *                 example: 1
 *               supervisor_id:
 *                 type: integer
 *                 nullable: true
 *                 example: null
 *               first_name:
 *                 type: string
 *                 example: "Ali"
 *               last_name:
 *                 type: string
 *                 example: "Valiyev"
 *               academic_degree:
 *                 type: string
 *                 example: "PhD"
 *               email:
 *                 type: string
 *                 example: "ali@example.com"
 *               phone_number:
 *                 type: string
 *                 example: "+998901234567"
 *               hire_date:
 *                 type: string
 *                 format: date
 *                 example: "2020-09-01"
 *               salary:
 *                 type: number
 *                 example: 8000000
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
 *     tags: [Teachers]
 *     summary: Delete teacher by ID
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
const teachersController = require("../controller/teachersController.js");
const express = require("express");
const router = express.Router();

router.post("/teachers", teachersController.createTeacher);
router.get("/teachers", teachersController.getTeachers);
router.get("/teachers/search", teachersController.searchTeacher);
router.get("/teachers/:id", teachersController.getTeacherById);
router.put("/teachers/:id", teachersController.updateTeacher);
router.delete("/teachers/:id", teachersController.deleteTeacher);

module.exports = router;
