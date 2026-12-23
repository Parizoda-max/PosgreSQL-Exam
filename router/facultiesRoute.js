const express = require("express");
const router = express.Router();
const facultyController = require("../controller/facultiesController");

/**
 * @swagger
 * tags:
 *   name: Faculties
 *   description: Faculty management
 */

/**
 * @swagger
 * /api/faculties:
 *   post:
 *     tags: [Faculties]
 *     summary: Create a new faculty
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *                 example: Kompyuter injiniringi
 *               dean_name:
 *                 type: string
 *                 example: Aliyev Vali
 *               phone_number:
 *                 type: string
 *                 example: "+998901234567"
 *               founded_year:
 *                 type: integer
 *                 example: 2005
 *     responses:
 *       201:
 *         description: Faculty created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/faculties", facultyController.createFaculty);

/**
 * @swagger
 * /api/faculties:
 *   get:
 *     tags: [Faculties]
 *     summary: Get all faculties
 *     responses:
 *       201:
 *         description: List of faculties
 *       500:
 *         description: Server error
 */
router.get("/faculties", facultyController.getFaculties);

/**
 * @swagger
 * /api/faculties/search:
 *   get:
 *     tags: [Faculties]
 *     summary: Search faculties by name or dean name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         example: Kompyuter
 *     responses:
 *       200:
 *         description: Matching faculties
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/faculties/search", facultyController.searchFaculty);

/**
 * @swagger
 * /api/faculties/{id}:
 *   get:
 *     tags: [Faculties]
 *     summary: Get faculty by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       201:
 *         description: Faculty details
 *       404:
 *         description: Faculty not found
 *       500:
 *         description: Server error
 */
router.get("/faculties/:id", facultyController.getFacultyById);

/**
 * @swagger
 * /api/faculties/{id}:
 *   put:
 *     tags: [Faculties]
 *     summary: Update faculty by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Dasturiy injiniring
 *               dean_name:
 *                 type: string
 *                 example: Karimov Anvar
 *               phone_number:
 *                 type: string
 *                 example: "+998911112233"
 *               founded_year:
 *                 type: integer
 *                 example: 2010
 *     responses:
 *       201:
 *         description: Faculty updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Faculty not found
 *       500:
 *         description: Server error
 */
router.put("/faculties/:id", facultyController.updateFaculty);

/**
 * @swagger
 * /api/faculties/{id}:
 *   delete:
 *     tags: [Faculties]
 *     summary: Delete faculty by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       201:
 *         description: Faculty deleted
 *       404:
 *         description: Faculty not found
 *       500:
 *         description: Server error
 */
router.delete("/faculties/:id", facultyController.deleteFaculty);

module.exports = router;
