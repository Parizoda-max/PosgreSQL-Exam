/**
 * @swagger
 * tags:
 *   name: Enrollments
 *   description: Enrollments management
 *
 * /api/enrollments:
 *   post:
 *     tags: [Enrollments]
 *     summary: Create a enrollment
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
 *               offering_id:
 *                 type: integer
 *                 example: 1
 *               enrolled_at:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-09-01T09:00:00Z"
 *               final_grade:
 *                 type: integer
 *                 example: 90
 *             required: [student_id, offering_id, enrolled_at]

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
 *     tags: [Enrollments]
 *     summary: Get all enrollments
 *     responses:
 *       201:
 *         description: List of enrollments
 *       500:
 *         description: Server error
 *
 * /api/enrollments/search:
 *   get:
 *     tags: [Enrollments]
 *     summary: Search enrollments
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
 * /api/enrollments/{id}:
 *   get:
 *     tags: [Enrollments]
 *     summary: Get enrollment by ID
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
 *     tags: [Enrollments]
 *     summary: Update enrollment by ID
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
 *               offering_id:
 *                 type: integer
 *                 example: 1
 *               enrolled_at:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-09-01T09:00:00Z"
 *               final_grade:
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
 *     tags: [Enrollments]
 *     summary: Delete enrollment by ID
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
const enrollmentsController = require("../controller/enrollmentsController.js");
const express = require("express");
const router = express.Router();

router.post("/enrollments", enrollmentsController.createEnrollment);
router.get("/enrollments", enrollmentsController.getEnrollments);
router.get("/enrollments/search", enrollmentsController.searchEnrollment);
router.get("/enrollments/:id", enrollmentsController.getEnrollmentById);
router.put("/enrollments/:id", enrollmentsController.updateEnrollment);
router.delete("/enrollments/:id", enrollmentsController.deleteEnrollment);

module.exports = router;
