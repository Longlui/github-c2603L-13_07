function ProductCard({ product, deleteProduct }) {
  return (
    <div className="card">

      <img src={product.image} alt={product.title} />

      <h3>{product.title}</h3>

      <p>Giá: ${product.price}</p>

      <button onClick={() => deleteProduct(product.id)}>
        Xóa
      </button>

    </div>
  );
}

export default ProductCard;