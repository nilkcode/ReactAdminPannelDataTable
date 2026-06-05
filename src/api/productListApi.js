import api from "./api";

export const getProductList = () => {
    return api.get('/products')
}