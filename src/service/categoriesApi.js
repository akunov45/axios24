import axios from "../axios";

class CategoriesApi {
  async getCategories() {
    try {
      const response = await axios.get("/categories");
      return response.data;
    } catch (error) {
      console.log(error, "ERROR");
    }
  }
}

export const apiCategories = new CategoriesApi();

