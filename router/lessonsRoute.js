/**
 * @swagger
 * tags:
 *   name: Lessons
 *   description: Lessons management
 *
 * /api/lessons:
 *   post:
 *     tags: [Lessons]
 *     summary: Create a lesson
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               offering_id:
 *                 type: integer
 *                 example: 1
 *               room_id:
 *                 type: integer
 *                 example: 1
 *               lesson_date:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-01"
 *               topic:
 *                 type: string
 *                 example: "Variables and data types"
 *               lesson_type:
 *                 type: string
 *                 example: "lecture"
 *             required: [offering_id, room_id, lesson_date, topic, lesson_type]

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
 *     tags: [Lessons]
 *     summary: Get all lessons
 *     responses:
 *       201:
 *         description: List of lessons
 *       500:
 *         description: Server error
 *
 * /api/lessons/search:
 *   get:
 *     tags: [Lessons]
 *     summary: Search lessons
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
 * /api/lessons/{id}:
 *   get:
 *     tags: [Lessons]
 *     summary: Get lesson by ID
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
 *     tags: [Lessons]
 *     summary: Update lesson by ID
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
 *               offering_id:
 *                 type: integer
 *                 example: 1
 *               room_id:
 *                 type: integer
 *                 example: 1
 *               lesson_date:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-01"
 *               topic:
 *                 type: string
 *                 example: "Variables and data types"
 *               lesson_type:
 *                 type: string
 *                 example: "lecture"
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
 *     tags: [Lessons]
 *     summary: Delete lesson by ID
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
const lessonsController = require("../controller/lessonsController.js");
const express = require("express");
const router = express.Router();

router.post("/lessons", lessonsController.createLesson);
router.get("/lessons", lessonsController.getLessons);
router.get("/lessons/search", lessonsController.searchLesson);
router.get("/lessons/:id", lessonsController.getLessonById);
router.put("/lessons/:id", lessonsController.updateLesson);
router.delete("/lessons/:id", lessonsController.deleteLesson);

module.exports = router;
