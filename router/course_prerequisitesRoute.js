/**
 * @swagger
 * tags:
 *   name: CoursePrerequisites
 *   description: CoursePrerequisites management
 *
 * /api/course_prerequisites:
 *   post:
 *     tags: [CoursePrerequisites]
 *     summary: Create a courseprerequisite
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               course_id:
 *                 type: integer
 *                 example: 1
 *               prerequisite_id:
 *                 type: integer
 *                 example: 1
 *             required: [course_id, prerequisite_id]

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
 *     tags: [CoursePrerequisites]
 *     summary: Get all course_prerequisites
 *     responses:
 *       201:
 *         description: List of course_prerequisites
 *       500:
 *         description: Server error
 *
 * /api/course_prerequisites/search:
 *   get:
 *     tags: [CoursePrerequisites]
 *     summary: Search course_prerequisites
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
 * /api/course_prerequisites/{id}:
 *   get:
 *     tags: [CoursePrerequisites]
 *     summary: Get courseprerequisite by ID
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
 *     tags: [CoursePrerequisites]
 *     summary: Update courseprerequisite by ID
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
 *               course_id:
 *                 type: integer
 *                 example: 1
 *               prerequisite_id:
 *                 type: integer
 *                 example: 1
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
 *     tags: [CoursePrerequisites]
 *     summary: Delete courseprerequisite by ID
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
const course_prerequisitesController = require("../controller/course_prerequisitesController.js");
const express = require("express");
const router = express.Router();

router.post("/course_prerequisites", course_prerequisitesController.createCoursePrerequisite);
router.get("/course_prerequisites", course_prerequisitesController.getCoursePrerequisites);
router.get("/course_prerequisites/search", course_prerequisitesController.searchCoursePrerequisite);
router.get("/course_prerequisites/:id", course_prerequisitesController.getCoursePrerequisiteById);
router.put("/course_prerequisites/:id", course_prerequisitesController.updateCoursePrerequisite);
router.delete("/course_prerequisites/:id", course_prerequisitesController.deleteCoursePrerequisite);

module.exports = router;
