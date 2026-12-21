import ProductCard from "./ProductCard";

function CategorySection({ category, cartItems, onAddProduct }) {
    const availableProducts = category.products.filter(
        product => Number(product.is_available) === 1
    );

    return (
        <section className="menu-category">
            <h2 className="menu-category__title">{category.name}</h2>

            {availableProducts.length > 0 ? (
                <div className="menu-category__products">
                    {availableProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            isInCart={cartItems.some(item => item.id === product.id)}
                            onAddProduct={onAddProduct}
                        />
                    ))}
                </div>
            ) : (
                <p>No products available.</p>
            )}
        </section>
    );
}

export default CategorySection;
