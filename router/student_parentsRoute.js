/**
 * @swagger
 * tags:
 *   name: StudentParents
 *   description: StudentParents management
 *
 * /api/student_parents:
 *   post:
 *     tags: [StudentParents]
 *     summary: Create a studentparent
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               parent_id:
 *                 type: integer
 *                 example: 1
 *               relation:
 *                 type: string
 *                 example: "father"
 *             required: [student_id, parent_id, relation]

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
 *     tags: [StudentParents]
 *     summary: Get all student_parents
 *     responses:
 *       201:
 *         description: List of student_parents
 *       500:
 *         description: Server error
 *
 * /api/student_parents/search:
 *   get:
 *     tags: [StudentParents]
 *     summary: Search student_parents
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
 * /api/student_parents/{id}:
 *   get:
 *     tags: [StudentParents]
 *     summary: Get studentparent by ID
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
 *     tags: [StudentParents]
 *     summary: Update studentparent by ID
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
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               parent_id:
 *                 type: integer
 *                 example: 1
 *               relation:
 *                 type: string
 *                 example: "father"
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
 *     tags: [StudentParents]
 *     summary: Delete studentparent by ID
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
const student_parentsController = require("../controller/student_parentsController.js");
const express = require("express");
const router = express.Router();

router.post("/student_parents", student_parentsController.createStudentParent);
router.get("/student_parents", student_parentsController.getStudentParents);
router.get("/student_parents/search", student_parentsController.searchStudentParent);
router.get("/student_parents/:id", student_parentsController.getStudentParentById);
router.put("/student_parents/:id", student_parentsController.updateStudentParent);
router.delete("/student_parents/:id", student_parentsController.deleteStudentParent);

module.exports = router;
