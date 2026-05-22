const Complaint = require("../models/Complaint");
const cloudinary = require("../config/cloudinary");

const createComplaint = async (req, res) => {
    try {
        const { title, description, category, location } = req.body;

        let imageUrl = "";

        if (req.file) {
            const fileBase64 = req.file.buffer.toString("base64");

            const result = await cloudinary.uploader.upload(
                `data:${req.file.mimetype};base64,${fileBase64}`,
                {
                    folder: "civic_issues",
                }
            );

            imageUrl = result.secure_url;
        }

        const complaint = await Complaint.create({
            title,
            description,
            category,
            location,
            image: imageUrl,
            user: req.user._id,
        });

        res.status(201).json(complaint);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getAllComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        res.json(complaints);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getMyComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find({
            user: req.user._id,
        });

        res.json(complaints);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const updateComplaintStatus = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                message: "Complaint not found",
            });
        }

        complaint.status = req.body.status || complaint.status;

        const updatedComplaint = await complaint.save();

        res.json(updatedComplaint);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const deleteComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                message: "Complaint not found",
            });
        }

        await complaint.deleteOne();

        res.json({
            message: "Complaint deleted",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getComplaintById = async (req, res) => {

    try {

        const complaint =
            await Complaint.findById(req.params.id);

        if (!complaint) {

            return res.status(404).json({
                message: "Complaint not found",
            });
        }

        res.json(complaint);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error",
        });
    }
};

module.exports = {
    createComplaint,
    getAllComplaints,
    getMyComplaints,
    updateComplaintStatus,
    deleteComplaint,
    getComplaintById,
};