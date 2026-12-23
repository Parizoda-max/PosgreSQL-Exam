/**
 * @swagger
 * tags:
 *   name: Programs
 *   description: Programs management
 *
 * /api/programs:
 *   post:
 *     tags: [Programs]
 *     summary: Create a program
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
 *               name:
 *                 type: string
 *                 example: "Computer Science"
 *               degree_level:
 *                 type: string
 *                 example: "Bachelor"
 *               duration_years:
 *                 type: integer
 *                 example: 4
 *               yearly_fee:
 *                 type: number
 *                 example: 12000000
 *             required: [department_id, name, degree_level, duration_years, yearly_fee]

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
 *     tags: [Programs]
 *     summary: Get all programs
 *     responses:
 *       201:
 *         description: List of programs
 *       500:
 *         description: Server error
 *
 * /api/programs/search:
 *   get:
 *     tags: [Programs]
 *     summary: Search programs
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
 * /api/programs/{id}:
 *   get:
 *     tags: [Programs]
 *     summary: Get program by ID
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
 *     tags: [Programs]
 *     summary: Update program by ID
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
 *               name:
 *                 type: string
 *                 example: "Computer Science"
 *               degree_level:
 *                 type: string
 *                 example: "Bachelor"
 *               duration_years:
 *                 type: integer
 *                 example: 4
 *               yearly_fee:
 *                 type: number
 *                 example: 12000000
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
 *     tags: [Programs]
 *     summary: Delete program by ID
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
const programsController = require("../controller/programsController.js");
const express = require("express");
const router = express.Router();

router.post("/programs", programsController.createProgram);
router.get("/programs", programsController.getPrograms);
router.get("/programs/search", programsController.searchProgram);
router.get("/programs/:id", programsController.getProgramById);
router.put("/programs/:id", programsController.updateProgram);
router.delete("/programs/:id", programsController.deleteProgram);

module.exports = router;
