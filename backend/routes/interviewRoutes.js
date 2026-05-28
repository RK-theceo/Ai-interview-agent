const express = require("express");

const router = express.Router();

const {
    createCandidate,
    getCandidates
} = require("../controllers/interviewController");

router.post("/candidate", createCandidate);
router.get("/candidate", getCandidates);

module.exports = router;