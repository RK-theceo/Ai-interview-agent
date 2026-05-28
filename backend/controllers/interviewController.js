const createCandidate = async (req, res) => {


try {

    console.log("Request received");

    const { message } = req.body;

    console.log(message);

    res.json({
        reply: "Tell me about yourself."
    });

} catch (error) {

    console.log(error);

    res.status(500).json({
        message: error.message
    });

}


};

const getCandidates = async (req, res) => {


try {

    res.json([]);

} catch (error) {

    console.log(error);

    res.status(500).json({
        message: error.message
    });

}


};

module.exports = {
createCandidate,
getCandidates
};
