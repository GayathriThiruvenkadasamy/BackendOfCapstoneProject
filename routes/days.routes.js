const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const daysController = require("../controller/days.controller");

router.post("/daysCount", authMiddleware, daysController.createCount);
router.get("/", authMiddleware, daysController.getdays);

module.exports = router;