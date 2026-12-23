/**
 * @swagger
 * tags:
 *   name: Groups
 *   description: Groups management
 *
 * /api/groups:
 *   post:
 *     tags: [Groups]
 *     summary: Create a group
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               program_id:
 *                 type: integer
 *                 example: 1
 *               curator_id:
 *                 type: integer
 *                 example: 1
 *               name:
 *                 type: string
 *                 example: "CS-2026-A"
 *               start_year:
 *                 type: integer
 *                 example: 2026
 *               language:
 *                 type: string
 *                 example: "Uzbek"
 *             required: [program_id, curator_id, name, start_year, language]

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
 *     tags: [Groups]
 *     summary: Get all groups
 *     responses:
 *       201:
 *         description: List of groups
 *       500:
 *         description: Server error
 *
 * /api/groups/search:
 *   get:
 *     tags: [Groups]
 *     summary: Search groups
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
 * /api/groups/{id}:
 *   get:
 *     tags: [Groups]
 *     summary: Get group by ID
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
 *     tags: [Groups]
 *     summary: Update group by ID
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
 *               program_id:
 *                 type: integer
 *                 example: 1
 *               curator_id:
 *                 type: integer
 *                 example: 1
 *               name:
 *                 type: string
 *                 example: "CS-2026-A"
 *               start_year:
 *                 type: integer
 *                 example: 2026
 *               language:
 *                 type: string
 *                 example: "Uzbek"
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
 *     tags: [Groups]
 *     summary: Delete group by ID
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
const groupsController = require("../controller/groupsController.js");
const express = require("express");
const router = express.Router();

router.post("/groups", groupsController.createGroup);
router.get("/groups", groupsController.getGroups);
router.get("/groups/search", groupsController.searchGroup);
router.get("/groups/:id", groupsController.getGroupById);
router.put("/groups/:id", groupsController.updateGroup);
router.delete("/groups/:id", groupsController.deleteGroup);

module.exports = router;
