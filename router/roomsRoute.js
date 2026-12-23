/**
 * @swagger
 * tags:
 *   name: Rooms
 *   description: Rooms management
 *
 * /api/rooms:
 *   post:
 *     tags: [Rooms]
 *     summary: Create a room
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               building_id:
 *                 type: integer
 *                 example: 1
 *               room_number:
 *                 type: string
 *                 example: "A-101"
 *               capacity:
 *                 type: integer
 *                 example: 30
 *               room_type:
 *                 type: string
 *                 example: "classroom"
 *               has_projector:
 *                 type: boolean
 *                 example: true
 *             required: [building_id, room_number]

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
 *     tags: [Rooms]
 *     summary: Get all rooms
 *     responses:
 *       201:
 *         description: List of rooms
 *       500:
 *         description: Server error
 *
 * /api/rooms/search:
 *   get:
 *     tags: [Rooms]
 *     summary: Search rooms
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
 * /api/rooms/{id}:
 *   get:
 *     tags: [Rooms]
 *     summary: Get room by ID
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
 *     tags: [Rooms]
 *     summary: Update room by ID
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
 *               building_id:
 *                 type: integer
 *                 example: 1
 *               room_number:
 *                 type: string
 *                 example: "A-101"
 *               capacity:
 *                 type: integer
 *                 example: 30
 *               room_type:
 *                 type: string
 *                 example: "classroom"
 *               has_projector:
 *                 type: boolean
 *                 example: true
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
 *     tags: [Rooms]
 *     summary: Delete room by ID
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
const roomsController = require("../controller/roomsController.js");
const express = require("express");
const router = express.Router();

router.post("/rooms", roomsController.createRoom);
router.get("/rooms", roomsController.getRooms);
router.get("/rooms/search", roomsController.searchRoom);
router.get("/rooms/:id", roomsController.getRoomById);
router.put("/rooms/:id", roomsController.updateRoom);
router.delete("/rooms/:id", roomsController.deleteRoom);

module.exports = router;
