const db = require("../../config/db");

const getAllProducts = async () => {
    const [rows] = await db.execute(
        process.env.GET_ALL_PRODUCTS_QUERY
    );

    return rows;
};

module.exports = {
    getAllProducts
};