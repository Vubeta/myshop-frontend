import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import ProductCard from "../components/ProductCard";
import type { Product } from "../types/Product";

export default function Home() {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        axiosClient.get("/products").then(res => setProducts(res.data));
    }, []);

    return (
        <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.map(p => (
                <ProductCard key={p.id} product={p} />
            ))}
        </div>
    );
}
