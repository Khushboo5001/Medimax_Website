import axios from "axios"

// const API_URL = "http://localhost:6785/api"
// export const IMAGE_URL = "http://localhost:6785"
const API_URL = "https://medimaxwebsitenew.vercel.app/api"
export const IMAGE_URL = "https://medimaxwebsitenew.vercel.app"

export const getAllProducts = async () => {
    const response = await axios.get(`${API_URL}/products`)
    return response.data
}
export const submitEnquiry = async (data) => {
    const response = await axios.post(
        `${API_URL}/enquire`,
        data
    )
    return response.data
}