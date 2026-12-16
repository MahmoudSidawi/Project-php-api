import ProductCard from "./ProductCard";

function CategorySection({ category }) {
    return (
        <section className="menu-category">
            <h2 className="menu-category__title">{category.name}</h2>

            <div className="menu-category__products">
                {category.products.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>
        </section>
    );
}

export default CategorySection;
