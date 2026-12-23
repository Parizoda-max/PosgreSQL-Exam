/**
 * @swagger
 * tags:
 *   name: Parents
 *   description: Parents management
 *
 * /api/parents:
 *   post:
 *     tags: [Parents]
 *     summary: Create a parent
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: "Ali"
 *               last_name:
 *                 type: string
 *                 example: "Valiyev"
 *               phone_number:
 *                 type: string
 *                 example: "+998901234567"
 *               workplace:
 *                 type: string
 *                 example: "University"
 *             required: [first_name, last_name, phone_number]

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
 *     tags: [Parents]
 *     summary: Get all parents
 *     responses:
 *       201:
 *         description: List of parents
 *       500:
 *         description: Server error
 *
 * /api/parents/search:
 *   get:
 *     tags: [Parents]
 *     summary: Search parents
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
 * /api/parents/{id}:
 *   get:
 *     tags: [Parents]
 *     summary: Get parent by ID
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
 *     tags: [Parents]
 *     summary: Update parent by ID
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
 *               first_name:
 *                 type: string
 *                 example: "Ali"
 *               last_name:
 *                 type: string
 *                 example: "Valiyev"
 *               phone_number:
 *                 type: string
 *                 example: "+998901234567"
 *               workplace:
 *                 type: string
 *                 example: "University"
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
 *     tags: [Parents]
 *     summary: Delete parent by ID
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
const parentsController = require("../controller/parentsController.js");
const express = require("express");
const router = express.Router();

router.post("/parents", parentsController.createParent);
router.get("/parents", parentsController.getParents);
router.get("/parents/search", parentsController.searchParent);
router.get("/parents/:id", parentsController.getParentById);
router.put("/parents/:id", parentsController.updateParent);
router.delete("/parents/:id", parentsController.deleteParent);

module.exports = router;
