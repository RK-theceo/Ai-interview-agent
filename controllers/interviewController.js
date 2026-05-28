const createCandidate = async (req, res) => {
try {

    res.status(201).json({
        success: true,
        data: req.body
    });

} catch (error) {

    res.status(500).json({
        message: error.message
    });

}

};

const getCandidates = async (req, res) => {
try {

    res.json([
        {
            name: "Raj",
            recommendation: "Good Candidate"
        }
    ]);

} catch (error) {

    res.status(500).json({
        message: error.message
    });

}

};

module.exports = {
createCandidate,
getCandidates
};
