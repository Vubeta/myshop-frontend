import type { Product } from "../types/Product";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className="border shadow rounded p-3">
            <img src={product.imageUrl} alt="" className="w-full h-40 object-cover"/>
            <h3 className="font-bold mt-2">{product.name}</h3>
            <p className="text-red-600 font-bold">{product.price.toLocaleString()} đ</p>
        </div>
    );
}
