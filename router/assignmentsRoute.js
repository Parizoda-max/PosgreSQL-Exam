/**
 * @swagger
 * tags:
 *   name: Assignments
 *   description: Assignments management
 *
 * /api/assignments:
 *   post:
 *     tags: [Assignments]
 *     summary: Create a assignment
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
 *               title:
 *                 type: string
 *                 example: "Course assignment"
 *               description:
 *                 type: string
 *                 example: "Example description"
 *               deadline:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-09-01T09:00:00Z"
 *               max_score:
 *                 type: integer
 *                 example: 100
 *             required: [offering_id, title, deadline, max_score]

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
 *     tags: [Assignments]
 *     summary: Get all assignments
 *     responses:
 *       201:
 *         description: List of assignments
 *       500:
 *         description: Server error
 *
 * /api/assignments/search:
 *   get:
 *     tags: [Assignments]
 *     summary: Search assignments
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
 * /api/assignments/{id}:
 *   get:
 *     tags: [Assignments]
 *     summary: Get assignment by ID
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
 *     tags: [Assignments]
 *     summary: Update assignment by ID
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
 *               title:
 *                 type: string
 *                 example: "Course assignment"
 *               description:
 *                 type: string
 *                 example: "Example description"
 *               deadline:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-09-01T09:00:00Z"
 *               max_score:
 *                 type: integer
 *                 example: 100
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
 *     tags: [Assignments]
 *     summary: Delete assignment by ID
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
const assignmentsController = require("../controller/assignmentsController.js");
const express = require("express");
const router = express.Router();

router.post("/assignments", assignmentsController.createAssignment);
router.get("/assignments", assignmentsController.getAssignments);
router.get("/assignments/search", assignmentsController.searchAssignment);
router.get("/assignments/:id", assignmentsController.getAssignmentById);
router.put("/assignments/:id", assignmentsController.updateAssignment);
router.delete("/assignments/:id", assignmentsController.deleteAssignment);

module.exports = router;
