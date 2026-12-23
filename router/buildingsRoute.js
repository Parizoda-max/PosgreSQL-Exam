/**
 * @swagger
 * tags:
 *   name: Buildings
 *   description: Buildings management
 */
const buildingsController = require("../controller/buildingsController.js");
const express = require("express");
const router = express.Router();

/**
 * @swagger
 * /api/buildings:
 *   post:
 *     tags: [Buildings]
 *     summary: Create a building
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Main Building"
 *               address:
 *                 type: string
 *                 example: "1 University Street"
 *               floors:
 *                 type: integer
 *                 example: 4
 *             required: [name]
 *     responses:
 *       201:
 *         description: Building created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/buildings", buildingsController.createBuilding);

/**
 * @swagger
 * /api/buildings:
 *   get:
 *     tags: [Buildings]
 *     summary: Get all buildings
 *     responses:
 *       201:
 *         description: List of buildings
 *       500:
 *         description: Server error
 */
router.get("/buildings", buildingsController.getBuildings);

/**
 * @swagger
 * /api/buildings/search:
 *   get:
 *     tags: [Buildings]
 *     summary: Search buildings by name or address
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *           example: "Example"
 *     responses:
 *       200:
 *         description: Matching buildings
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/buildings/search", buildingsController.searchBuilding);

/**
 * @swagger
 * /api/buildings/{id}:
 *   get:
 *     tags: [Buildings]
 *     summary: Get a building by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       201:
 *         description: Building details
 *       404:
 *         description: Building not found
 *       500:
 *         description: Server error
 */
router.get("/buildings/:id", buildingsController.getBuildingById);

/**
 * @swagger
 * /api/buildings/{id}:
 *   put:
 *     tags: [Buildings]
 *     summary: Update a building by ID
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
 *                 example: "Main Building"
 *               address:
 *                 type: string
 *                 example: "1 University Street"
 *               floors:
 *                 type: integer
 *                 example: 4
 *     responses:
 *       201:
 *         description: Building updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Building not found
 *       500:
 *         description: Server error
 */
router.put("/buildings/:id", buildingsController.updateBuilding);

/**
 * @swagger
 * /api/buildings/{id}:
 *   delete:
 *     tags: [Buildings]
 *     summary: Delete a building by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       201:
 *         description: Building deleted
 *       404:
 *         description: Building not found
 *       500:
 *         description: Server error
 */
router.delete("/buildings/:id", buildingsController.deleteBuilding);

module.exports = router;
