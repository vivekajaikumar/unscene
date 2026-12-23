import { useEffect, useState } from 'react';
import Navbar from './components/navbar/Navbar';
import PortraitGallery from './components/PortraitGallery';

export default function App() {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await fetch('/api/products');
                if (!response.ok) {
                    throw new Error('Could not load products');
                }
                const data = await response.json();
                setProducts(data);
            } catch (error) {
                setError(error.message);
            }
        }

        loadProducts();
    }, []);

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-neutral-100 p-6">
                <PortraitGallery />
                <h2 className="text-2xl">Eyewear collection</h2>
                {error && <p>{error}</p>}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {products.map(product => (
                        <article key={product.id}>
                            <img src={product.image_url} alt={product.name} className="w-full" />
                            <h3>{product.name}</h3>
                            <p>₹{product.price}</p>
                        </article>
                    ))}
                </div>
            </main>
        </>
    );
}