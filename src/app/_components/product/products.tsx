import { API_URL } from "@/app/configs/global";
import { Product } from "@/types/product";
import ProductList from "./product-list";

async function getProducts(category: string, type: string, colorId: string): Promise<Product[]> {
    const res = await fetch(`${API_URL}/product/sieve?blurWithBlurhash=true&withDelay=3${category ? '&category=' + category : ''}${type ? '&type=' + type : ''}${colorId ? '&colorId=' + colorId : ''}`, { cache: 'no-store' });
    return res.json();
}

export default async function Products({ category, type, colorId }: { category: string; type: string, colorId: string }) {
    const products = await getProducts(category, type, colorId);
    console.log(products);
    return (
        <ProductList products={products} />
    );
}
