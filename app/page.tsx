import Image from "next/image";

export default async function Home() {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();

  const products = Array.isArray(data.products)
    ? data.products.slice(0, 10)
    : [];

  return (
    <div>
      {products.map((product: any, id: number) => (
        <div key={id}>{product.title}</div>
      ))}
    </div>
  );
}
