import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
import ProductForm from "./ProductForm";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  function fetchProducts() {
    axios
      .get("https://fakestoreapi.com/products")
      .then(function (response) {
        setProducts(response.data);
      });
  }


  useEffect(function () {
    fetchProducts();
  }, []);


  function addProduct(product) {
    axios
      .post("https://fakestoreapi.com/products", product)
      .then(function (response) {
        setProducts(products.concat(response.data));
      });
  }

  function deleteProduct(id) {
    axios
      .delete(`https://fakestoreapi.com/products/${id}`)
      .then(function () {
        setProducts(
          products.filter(function (item) {
            return item.id !== id;
          })
        );
      });
  }

  return (
    <div className="container">
      <h1>Quản lý sản phẩm</h1>

      <ProductForm addProduct={addProduct} />

      <div className="list">
        {products.map(function (item) {
          return (
            <ProductCard
              key={item.id}
              product={item}
              deleteProduct={deleteProduct}
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;