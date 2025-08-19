
import { useEffect, useState } from "react"
import { apiProduct } from "./service/productApi"
import { apiCategories } from "./service/categoriesApi"

const App = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [active, setActive] = useState("active")

  useEffect(() => {
    apiProduct.getProducts().then(data => {
      console.log(data);
      setProducts(data)
    })
    apiCategories.getCategories().then(data => {
      console.log(data);
      setCategories(data)
      setActive(data[0].name)
    })
  }, [])

  if (categories.length === 0) {
    return (
      <div>Loading...</div>
    )
  }

  const changeActive = (name) => {
    setActive(name)
  }

  return (
    <div className="container">
      <div>
        <h3>Categories</h3>
        <div>
          {categories.map(category => (
            <button
              onClick={() => {
                changeActive(category.name)
                apiProduct.getProductsByCategory(category.id).then(data => {
                  console.log(data);
                  setProducts(data)
                })
              }}
              className={active === category.name ? "active" : ""}
              key={category.id}>{category.name}
            </button>
          ))}
        </div>
      </div>
      <h2>Products List</h2>
      <ul>
        {products.length === 0 && <h3>Нет продуктов</h3>}

        {products.map((product, index) => (
          <li key={product.id}>
            {index + 1} -  <img width={100} src={product.images[0]} alt="" />
            {product.title}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App