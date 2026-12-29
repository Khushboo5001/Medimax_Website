const enquiryService = require("./enquiryService")

const createEnquiry = async (req, res) => {
    try {
        const { name, phone, district_city, enquiry_type, requirement } = req.body
        if (!name || !phone || !district_city || !enquiry_type) {
            return res.status(400).json({
                success: false,
                message: "fields are required"
            })
        }
        if (!["PCD Franchise", "Third Party Manufacturing"].includes(enquiry_type)) {
            return res.status(400).json({
                success: false,
                message: "Invalid enquiry type"
            });
        }
        const result = await enquiryService.saveEnquiry({
            name, phone, district_city, enquiry_type, requirement: requirement ?? null
        })
        return res.status(200).json({
            success: true,
            message: "Enquiry submitted successfully",
            id: result.insertId
        })
    } catch (error) {
        console.error("Create Enquiry Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to submit enquiry"
        });
    }
}

module.exports = {
    createEnquiry
}