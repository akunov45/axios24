
import axios from "../axios";

class ProductApi {
  async getProducts() {
    try {
      const response = await axios.get("/products");
      return response.data;
    } catch (error) {
      console.log(error, "ERROR");
    }
  }
  async getProductsByCategory(id) {
    try {
      const response = await axios.get(`/categories/${id}/products`);
      return response.data;
    } catch (error) {
      console.log(error, "ERROR");
    }
  }
}

export const apiProduct = new ProductApi();

