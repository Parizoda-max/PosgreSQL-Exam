/**
 * @swagger
 * tags:
 *   name: Schedules
 *   description: Schedules management
 *
 * /api/schedules:
 *   post:
 *     tags: [Schedules]
 *     summary: Create a schedule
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
 *               week_day:
 *                 type: integer
 *                 example: 1
 *               start_time:
 *                 type: string
 *                 format: time
 *                 example: "09:00:00"
 *               end_time:
 *                 type: string
 *                 format: time
 *                 example: "10:30:00"
 *             required: [offering_id, room_id, week_day, start_time, end_time]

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
 *     tags: [Schedules]
 *     summary: Get all schedules
 *     responses:
 *       201:
 *         description: List of schedules
 *       500:
 *         description: Server error
 *
 * /api/schedules/search:
 *   get:
 *     tags: [Schedules]
 *     summary: Search schedules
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
 * /api/schedules/{id}:
 *   get:
 *     tags: [Schedules]
 *     summary: Get schedule by ID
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
 *     tags: [Schedules]
 *     summary: Update schedule by ID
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
 *               week_day:
 *                 type: integer
 *                 example: 1
 *               start_time:
 *                 type: string
 *                 format: time
 *                 example: "09:00:00"
 *               end_time:
 *                 type: string
 *                 format: time
 *                 example: "10:30:00"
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
 *     tags: [Schedules]
 *     summary: Delete schedule by ID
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
const schedulesController = require("../controller/schedulesController.js");
const express = require("express");
const router = express.Router();

router.post("/schedules", schedulesController.createSchedule);
router.get("/schedules", schedulesController.getSchedules);
router.get("/schedules/search", schedulesController.searchSchedule);
router.get("/schedules/:id", schedulesController.getScheduleById);
router.put("/schedules/:id", schedulesController.updateSchedule);
router.delete("/schedules/:id", schedulesController.deleteSchedule);

module.exports = router;
