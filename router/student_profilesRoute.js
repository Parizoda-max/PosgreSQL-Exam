/**
 * @swagger
 * tags:
 *   name: StudentProfiles
 *   description: StudentProfiles management
 *
 * /api/student_profiles:
 *   post:
 *     tags: [StudentProfiles]
 *     summary: Create a studentprofile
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
 *               passport_series:
 *                 type: string
 *                 example: "AA1234567"
 *               home_address:
 *                 type: string
 *                 example: "1 University Street"
 *               city:
 *                 type: string
 *                 example: "Tashkent"
 *               has_dormitory:
 *                 type: boolean
 *                 example: false
 *               photo_url:
 *                 type: string
 *                 example: "https://example.com/photo.jpg"
 *             required: [student_id]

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
 *     tags: [StudentProfiles]
 *     summary: Get all student_profiles
 *     responses:
 *       201:
 *         description: List of student_profiles
 *       500:
 *         description: Server error
 *
 * /api/student_profiles/search:
 *   get:
 *     tags: [StudentProfiles]
 *     summary: Search student_profiles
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
 * /api/student_profiles/{id}:
 *   get:
 *     tags: [StudentProfiles]
 *     summary: Get studentprofile by ID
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
 *     tags: [StudentProfiles]
 *     summary: Update studentprofile by ID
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
 *               passport_series:
 *                 type: string
 *                 example: "AA1234567"
 *               home_address:
 *                 type: string
 *                 example: "1 University Street"
 *               city:
 *                 type: string
 *                 example: "Tashkent"
 *               has_dormitory:
 *                 type: boolean
 *                 example: false
 *               photo_url:
 *                 type: string
 *                 example: "https://example.com/photo.jpg"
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
 *     tags: [StudentProfiles]
 *     summary: Delete studentprofile by ID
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
const student_profilesController = require("../controller/student_profilesController.js");
const express = require("express");
const router = express.Router();

router.post("/student_profiles", student_profilesController.createStudentProfile);
router.get("/student_profiles", student_profilesController.getStudentProfiles);
router.get("/student_profiles/search", student_profilesController.searchStudentProfile);
router.get("/student_profiles/:id", student_profilesController.getStudentProfileById);
router.put("/student_profiles/:id", student_profilesController.updateStudentProfile);
router.delete("/student_profiles/:id", student_profilesController.deleteStudentProfile);

module.exports = router;
