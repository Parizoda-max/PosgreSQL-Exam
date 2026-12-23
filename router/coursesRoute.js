/**
 * @swagger
 * tags:
 *   name: Courses
 *   description: Courses management
 *
 * /api/courses:
 *   post:
 *     tags: [Courses]
 *     summary: Create a course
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
 *               code:
 *                 type: string
 *                 example: "CS101"
 *               name:
 *                 type: string
 *                 example: "Introduction to Programming"
 *               credits:
 *                 type: integer
 *                 example: 3
 *               description:
 *                 type: string
 *                 example: "Example description"
 *             required: [department_id, code, name, credits]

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
 *     tags: [Courses]
 *     summary: Get all courses
 *     responses:
 *       201:
 *         description: List of courses
 *       500:
 *         description: Server error
 *
 * /api/courses/search:
 *   get:
 *     tags: [Courses]
 *     summary: Search courses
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
 * /api/courses/{id}:
 *   get:
 *     tags: [Courses]
 *     summary: Get course by ID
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
 *     tags: [Courses]
 *     summary: Update course by ID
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
 *               code:
 *                 type: string
 *                 example: "CS101"
 *               name:
 *                 type: string
 *                 example: "Introduction to Programming"
 *               credits:
 *                 type: integer
 *                 example: 3
 *               description:
 *                 type: string
 *                 example: "Example description"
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
 *     tags: [Courses]
 *     summary: Delete course by ID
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
const coursesController = require("../controller/coursesController.js");
const express = require("express");
const router = express.Router();

router.post("/courses", coursesController.createCourse);
router.get("/courses", coursesController.getCourses);
router.get("/courses/search", coursesController.searchCourse);
router.get("/courses/:id", coursesController.getCourseById);
router.put("/courses/:id", coursesController.updateCourse);
router.delete("/courses/:id", coursesController.deleteCourse);

module.exports = router;
