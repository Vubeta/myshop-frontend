export interface ProductBase {
    name: string;
    description?: string;
    price: number;
    imageUrl: string;
    category?: string;
    available?: boolean;
}

export interface Product extends ProductBase {
    id: number; // luôn có id
}