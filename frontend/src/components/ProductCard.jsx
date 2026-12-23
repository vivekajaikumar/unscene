export default function ProductCard({ product }) {
    return (
        <article>
            <img
                src={product.image_url}
                alt={product.name}
                className="w-full"
            />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
        </article>
    );
}