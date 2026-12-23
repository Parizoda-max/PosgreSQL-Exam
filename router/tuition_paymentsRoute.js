/**
 * @swagger
 * tags:
 *   name: TuitionPayments
 *   description: TuitionPayments management
 *
 * /api/tuition_payments:
 *   post:
 *     tags: [TuitionPayments]
 *     summary: Create a tuitionpayment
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
 *               semester_id:
 *                 type: integer
 *                 example: 1
 *               amount:
 *                 type: number
 *                 example: 1500000
 *               method:
 *                 type: string
 *                 example: "card"
 *               paid_at:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-09-01T09:00:00Z"
 *             required: [student_id, semester_id, amount, method, paid_at]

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
 *     tags: [TuitionPayments]
 *     summary: Get all tuition_payments
 *     responses:
 *       201:
 *         description: List of tuition_payments
 *       500:
 *         description: Server error
 *
 * /api/tuition_payments/search:
 *   get:
 *     tags: [TuitionPayments]
 *     summary: Search tuition_payments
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
 * /api/tuition_payments/{id}:
 *   get:
 *     tags: [TuitionPayments]
 *     summary: Get tuitionpayment by ID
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
 *     tags: [TuitionPayments]
 *     summary: Update tuitionpayment by ID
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
 *               semester_id:
 *                 type: integer
 *                 example: 1
 *               amount:
 *                 type: number
 *                 example: 1500000
 *               method:
 *                 type: string
 *                 example: "card"
 *               paid_at:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-09-01T09:00:00Z"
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
 *     tags: [TuitionPayments]
 *     summary: Delete tuitionpayment by ID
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
const tuition_paymentsController = require("../controller/tuition_paymentsController.js");
const express = require("express");
const router = express.Router();

router.post("/tuition_payments", tuition_paymentsController.createTuitionPayment);
router.get("/tuition_payments", tuition_paymentsController.getTuitionPayments);
router.get("/tuition_payments/search", tuition_paymentsController.searchTuitionPayment);
router.get("/tuition_payments/:id", tuition_paymentsController.getTuitionPaymentById);
router.put("/tuition_payments/:id", tuition_paymentsController.updateTuitionPayment);
router.delete("/tuition_payments/:id", tuition_paymentsController.deleteTuitionPayment);

module.exports = router;
