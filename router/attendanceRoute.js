/**
 * @swagger
 * tags:
 *   name: Attendance
 *   description: Attendance management
 *
 * /api/attendance:
 *   post:
 *     tags: [Attendance]
 *     summary: Create a attendance
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               lesson_id:
 *                 type: integer
 *                 example: 1
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               is_present:
 *                 type: boolean
 *                 example: true
 *               reason:
 *                 type: string
 *                 example: "Medical leave"
 *             required: [lesson_id, student_id, is_present]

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
 *     tags: [Attendance]
 *     summary: Get all attendance
 *     responses:
 *       201:
 *         description: List of attendance
 *       500:
 *         description: Server error
 *
 * /api/attendance/search:
 *   get:
 *     tags: [Attendance]
 *     summary: Search attendance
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
 * /api/attendance/{id}:
 *   get:
 *     tags: [Attendance]
 *     summary: Get attendance by ID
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
 *     tags: [Attendance]
 *     summary: Update attendance by ID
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
 *               lesson_id:
 *                 type: integer
 *                 example: 1
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               is_present:
 *                 type: boolean
 *                 example: true
 *               reason:
 *                 type: string
 *                 example: "Medical leave"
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
 *     tags: [Attendance]
 *     summary: Delete attendance by ID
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
const attendanceController = require("../controller/attendanceController.js");
const express = require("express");
const router = express.Router();

router.post("/attendance", attendanceController.createAttendance);
router.get("/attendance", attendanceController.getAttendance);
router.get("/attendance/search", attendanceController.searchAttendance);
router.get("/attendance/:id", attendanceController.getAttendanceById);
router.put("/attendance/:id", attendanceController.updateAttendance);
router.delete("/attendance/:id", attendanceController.deleteAttendance);

module.exports = router;
