function ProductCard({ product, onAddToCart }) {
  const initials = product.title
    ?.split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        {product.image ? (
          <img src={product.image} alt={product.title} />
        ) : (
          <div
            style={{
              height: "140px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: "26px",
              fontWeight: 600,
            }}
          >
            {initials}
          </div>
        )}
      </div>

      <div className="product-body">
        <div className="product-title">{product.title}</div>
        {product.description && (
          <div className="product-tagline">
            {product.description.length > 60
              ? product.description.slice(0, 57) + "..."
              : product.description}
          </div>
        )}
        <div className="product-meta">
          <div className="product-price">
            {product.price} lei{" "}
            <span>/ 50–100 ml (simulat)</span>
          </div>
          <button
            type="button"
            className="btn-add-cart"
            onClick={() => onAddToCart(product)}
          >
            <span>+</span>
            <span>Coș</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
