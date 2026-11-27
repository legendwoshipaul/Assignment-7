import ProductList from "@/components/ProductList";
import { getProducts, type Product } from "@/lib/api";

export default async function HomePage() {
  let products: Product[] = [];

  try {
    products = await getProducts();
  } catch (error) {
    console.error("Failed to fetch products:", error);
  }

  return (
    <>
      <h1>Product Showcase</h1>
      <ProductList products={products} />
    </>
  );
}