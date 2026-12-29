const db = require("../../config/db");

const saveEnquiry = async ({
    name,
    phone,
    district_city,
    enquiry_type,
    requirement
}) => {
    const [result] = await db.execute(
        `INSERT INTO Enquiries
        (name, phone, district_city, enquiry_type, requirement)
        VALUES (?, ?, ?, ?, ?)`,
        [name, phone, district_city, enquiry_type, requirement]
    );

    return result;
};

module.exports = {
    saveEnquiry
};