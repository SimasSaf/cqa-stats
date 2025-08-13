const { Router } = require("express");
const asyncHandler = require("../middleware/asyncHandler");
const { fetchSaveAndSend } = require("../controllers/issues.controller");

const router = Router();

router.post("/fetch-save", asyncHandler(fetchSaveAndSend));

module.exports = router;
