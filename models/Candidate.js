const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema({
    name: String,

    transcript: [String],

    score: {
        communication: Number,
        confidence: Number,
        technical: Number
    },

    recommendation: String

}, { timestamps: true });

module.exports = mongoose.model("Candidate", candidateSchema);