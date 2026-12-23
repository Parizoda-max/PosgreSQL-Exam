/**
 * @swagger
 * tags:
 *   name: CourseOfferings
 *   description: CourseOfferings management
 *
 * /api/course_offerings:
 *   post:
 *     tags: [CourseOfferings]
 *     summary: Create a courseoffering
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
 *               semester_id:
 *                 type: integer
 *                 example: 1
 *               teacher_id:
 *                 type: integer
 *                 example: 1
 *               max_students:
 *                 type: integer
 *                 example: 30
 *             required: [course_id, semester_id, teacher_id, max_students]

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
 *     tags: [CourseOfferings]
 *     summary: Get all course_offerings
 *     responses:
 *       201:
 *         description: List of course_offerings
 *       500:
 *         description: Server error
 *
 * /api/course_offerings/search:
 *   get:
 *     tags: [CourseOfferings]
 *     summary: Search course_offerings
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
 * /api/course_offerings/{id}:
 *   get:
 *     tags: [CourseOfferings]
 *     summary: Get courseoffering by ID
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
 *     tags: [CourseOfferings]
 *     summary: Update courseoffering by ID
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
 *               semester_id:
 *                 type: integer
 *                 example: 1
 *               teacher_id:
 *                 type: integer
 *                 example: 1
 *               max_students:
 *                 type: integer
 *                 example: 30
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
 *     tags: [CourseOfferings]
 *     summary: Delete courseoffering by ID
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
const course_offeringsController = require("../controller/course_offeringsController.js");
const express = require("express");
const router = express.Router();

router.post("/course_offerings", course_offeringsController.createCourseOffering);
router.get("/course_offerings", course_offeringsController.getCourseOfferings);
router.get("/course_offerings/search", course_offeringsController.searchCourseOffering);
router.get("/course_offerings/:id", course_offeringsController.getCourseOfferingById);
router.put("/course_offerings/:id", course_offeringsController.updateCourseOffering);
router.delete("/course_offerings/:id", course_offeringsController.deleteCourseOffering);

module.exports = router;
