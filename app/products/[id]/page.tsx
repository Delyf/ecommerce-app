import { getProductById } from "@/app/api/products/dataSoure"; 
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>; // Declaramos params como Promise
}

export default async function ProductDetailPage({ params }: PageProps) {
  //Resolvemos la promesa obligatoriamente
  const resolvedParams = await params;
  const numericId = Number(resolvedParams.id);

  //Obtenemos el producto de Supabase
  const product = await getProductById(numericId);

  if (!product) {
    notFound(); // Muestra la página 404 si el ID no existe en Supabase
  }

  return (
    <div className="max-w-4xl mx-auto p-6 flex flex-col md:flex-row gap-8">
      <div className="w-full md:w-1/2">
        <img
          src={product.cover}
          alt={product.name}
          className="w-full h-auto object-cover rounded-xl shadow-lg"
        />
      </div>
      <div className="w-full md:w-1/2 flex flex-col gap-4">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-gray-400">{product.brand}</p>
        <p className="text-2xl font-semibold text-blue-500">
          {product.currency} {product.price}
        </p>
        <p className="text-gray-300">{product.description}</p>
      </div>
    </div>
  );
}