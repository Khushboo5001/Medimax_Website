const productsService = require("./productsService")

const getAllProducts = async (req, res) => {
    try {
        const products = await productsService.getAllProducts()
        // console.log("PRODUCTS", products)

        return res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            data: products
        })

    } catch (error) {
        console.error("Get Products Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch products"
        });
    }

}

module.exports = {
    getAllProducts
};