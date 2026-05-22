const express = require("express");

const {
    createComplaint,
    getAllComplaints,
    getMyComplaints,
    updateComplaintStatus,
    deleteComplaint,
    getComplaintById,
} = require("../controllers/complaintController");

const {
    protect,
    adminOnly,
} = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.post(
    "/",
    protect,
    upload.single("image"),
    createComplaint
);

router.get("/my", protect, getMyComplaints);

router.get(
    "/:id",
    protect,
    getComplaintById
);

router.get(
    "/",
    protect,
    adminOnly,
    getAllComplaints
);

router.put(
    "/:id",
    protect,
    adminOnly,
    updateComplaintStatus
);

router.delete(
    "/:id",
    protect,
    adminOnly,
    deleteComplaint
);

module.exports = router;