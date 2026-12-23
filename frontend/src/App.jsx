import { useEffect, useState } from 'react';
import Navbar from './components/navbar/Navbar';
import PortraitGallery from './components/PortraitGallery';
import ProductCard from './components/ProductCard';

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
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </main>
        </>
    );
}