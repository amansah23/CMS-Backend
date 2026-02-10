const Artifact = require("../models/artifact.model");



exports.createArtifact = async (req, res) => {
    try {
        const payload = {
            ...req.body,
            createdBy: req.user?.id,
        };

        const artifact = await Artifact.create(payload);
        res.status(201).json(artifact);
    } catch (err) {
        console.error("createArtifact error:", err);
        res.status(500).json({ message: "Could not create artifact" });
    }
};

exports.getArtifacts = async (req, res) => {
    try {
        const artifacts = await Artifact.find().populate("createdBy", "email");
        res.json(artifacts);
    } catch (err) {
        console.error("getArtifacts error:", err);
        res.status(500).json({ message: "Could not fetch artifacts" });
    }
};

