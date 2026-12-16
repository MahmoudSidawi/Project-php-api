
function ProductCard({ product }) {
    return (
        <article className="menu-product">
            <h3>{product.name}</h3>
            <p>${product.price}</p>

            <button disabled={!Number(product.is_available)}>
                Add to cart
            </button>
        </article>
    );
}

export default ProductCard;
