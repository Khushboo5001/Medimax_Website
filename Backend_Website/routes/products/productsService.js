const db = require("../../config/db");

const getAllProducts = async () => {
    const [rows] = await db.execute("SELECT * FROM products");
    return rows;
};

module.exports = {
    getAllProducts
};