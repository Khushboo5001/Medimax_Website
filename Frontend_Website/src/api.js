import axios from "axios"

const API_URL = "http://localhost:3000/api"
export const IMAGE_URL = "http://localhost:3000"

export const getAllProducts = async () => {
    const response = await axios.get(`${API_URL}/products`)
    return response.data
}
