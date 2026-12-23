/**
 * @swagger
 * tags:
 *   name: Semesters
 *   description: Semesters management
 *
 * /api/semesters:
 *   post:
 *     tags: [Semesters]
 *     summary: Create a semester
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Fall 2026
 *               start_date:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-01"
 *               end_date:
 *                 type: string
 *                 format: date
 *                 example: "2027-01-15"
 *             required: [name, start_date, end_date]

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
 *     tags: [Semesters]
 *     summary: Get all semesters
 *     responses:
 *       201:
 *         description: List of semesters
 *       500:
 *         description: Server error
 *
 * /api/semesters/search:
 *   get:
 *     tags: [Semesters]
 *     summary: Search semesters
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
 * /api/semesters/{id}:
 *   get:
 *     tags: [Semesters]
 *     summary: Get semester by ID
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
 *     tags: [Semesters]
 *     summary: Update semester by ID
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
 *               name:
 *                 type: string
 *                 example: Fall 2026
 *               start_date:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-01"
 *               end_date:
 *                 type: string
 *                 format: date
 *                 example: "2027-01-15"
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
 *     tags: [Semesters]
 *     summary: Delete semester by ID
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
const semestersController = require("../controller/semestersController.js");
const express = require("express");
const router = express.Router();

router.post("/semesters", semestersController.createSemester);
router.get("/semesters", semestersController.getSemesters);
router.get("/semesters/search", semestersController.searchSemester);
router.get("/semesters/:id", semestersController.getSemesterById);
router.put("/semesters/:id", semestersController.updateSemester);
router.delete("/semesters/:id", semestersController.deleteSemester);

module.exports = router;
