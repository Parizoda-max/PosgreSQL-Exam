const express = require("express");
const router = express.Router();
const departmentController = require("../controller/departmentController");

/**
 * @swagger
 * tags:
 *   name: Departments
 *   description: Department management
 */

/**
 * @swagger
 * /api/departments:
 *   post:
 *     tags: [Departments]
 *     summary: Create a new department
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [faculty_id, name]
 *             properties:
 *               faculty_id:
 *                 type: integer
 *                 example: 1
 *               name:
 *                 type: string
 *                 example: Dasturiy injiniring kafedrasi
 *               phone_number:
 *                 type: string
 *                 example: "+998901234567"
 *     responses:
 *       201:
 *         description: Department created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Faculty not found
 *       500:
 *         description: Server error
 */
router.post("/departments", departmentController.createDepartment);

/**
 * @swagger
 * /api/departments:
 *   get:
 *     tags: [Departments]
 *     summary: Get all departments
 *     responses:
 *       201:
 *         description: List of departments
 *       500:
 *         description: Server error
 */
router.get("/departments", departmentController.getDepartments);

/**
 * @swagger
 * /api/departments/search:
 *   get:
 *     tags: [Departments]
 *     summary: Search departments by name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         example: Dasturiy
 *     responses:
 *       200:
 *         description: Matching departments
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/departments/search", departmentController.searchDepartment);

/**
 * @swagger
 * /api/departments/{id}:
 *   get:
 *     tags: [Departments]
 *     summary: Get department by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       201:
 *         description: Department details
 *       404:
 *         description: Department not found
 *       500:
 *         description: Server error
 */
router.get("/departments/:id", departmentController.getDepartmentById);

/**
 * @swagger
 * /api/departments/{id}:
 *   put:
 *     tags: [Departments]
 *     summary: Update department by ID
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
 *               faculty_id:
 *                 type: integer
 *                 example: 1
 *               name:
 *                 type: string
 *                 example: Sun'iy intellekt kafedrasi
 *               phone_number:
 *                 type: string
 *                 example: "+998911112233"
 *     responses:
 *       201:
 *         description: Department updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Department or faculty not found
 *       500:
 *         description: Server error
 */
router.put("/departments/:id", departmentController.updateDepartment);

/**
 * @swagger
 * /api/departments/{id}:
 *   delete:
 *     tags: [Departments]
 *     summary: Delete department by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       201:
 *         description: Department deleted
 *       404:
 *         description: Department not found
 *       500:
 *         description: Server error
 */
router.delete("/departments/:id", departmentController.deleteDepartment);

module.exports = router;
