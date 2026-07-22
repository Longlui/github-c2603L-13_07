import { useState } from "react";

function ProductForm({ addProduct }) {

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  function handleSubmit(e) {

    e.preventDefault();

    let newProduct = {

      title: title,
      price: Number(price),
      image: image,
      description: "New Product",
      category: "electronics",

    };

    addProduct(newProduct);

    setTitle("");
    setPrice("");
    setImage("");

  }

  return (

    <form onSubmit={handleSubmit}>

      <input type="text" placeholder="Tên sản phẩm" value={title} onChange={(e) => setTitle(e.target.value)}/>

      <input type="number" placeholder="Giá" value={price} onChange={(e) => setPrice(e.target.value)}/>

      <input type="text" placeholder="Link ảnh" value={image} onChange={(e) => setImage(e.target.value)}/>

      <button type="submit">Thêm sản phẩm</button>

    </form>

  );
}

export default ProductForm;