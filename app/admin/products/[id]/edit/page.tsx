import { notFound } from "next/navigation";
import { getProductById } from "@/app/api/products/dataSoure";
import { ProductForm } from "@/app/dashboard/products/components/productForm";

//CUANDO PRESIONAMOS EDITAR

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>; //TIENE QUE COINCIDIR EL ID
}) {
  const { id } = await params; 
  const product = await getProductById(Number(id));

  if (!product) {//BUSCA PRODUCT POR ID 
    return <div className="p-6 text-white">Producto no encontrado en la base de datos</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Editar Producto</h1>
      {/* Pasamos el producto obtenido al formulario */}
      <ProductForm product={product} />
    </div>
  );
}