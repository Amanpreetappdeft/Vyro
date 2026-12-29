import { ALL_PRODUCTS } from "@/data/products";
import ProductDetailClient from "./ProductDetailClient";

export function generateStaticParams() {
  return ALL_PRODUCTS.map((p) => ({ id: p.id }));
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = ALL_PRODUCTS.find((p) => p.id === id) || ALL_PRODUCTS[0];
  const related = ALL_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 5);

  return <ProductDetailClient product={product} related={related} />;
}
