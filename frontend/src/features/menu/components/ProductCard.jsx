function ProductCard({ product, isInCart, onAddProduct }) {
    return (
        <article className="menu-product">
            <h3>{product.name}</h3>
            <p>${product.price}</p>

            <button type="button" onClick={() => onAddProduct(product)}>
                {isInCart ? "Added to cart" : "Add to cart"}
            </button>
        </article>
    );
}

export default ProductCard;
