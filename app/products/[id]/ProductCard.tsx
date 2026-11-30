import { Product } from "@/types";
import { Button } from "@heroui/react";

interface Props {
  product: Product;
}
// Creamos el formato del precio con comas para los miles
  export function ProductCard({ product }: Props) {
  // 1. La constante de formato va ADENTRO del componente, antes del return
  const formattedPrice = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: product.currency || "MXN",
  }).format(product.price);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
      <div className="max-w-5xl mx-auto w-full">
        <img
          className="w-full max-h-[500px] object-contain rounded-2xl"
          src={product.cover}
          alt={product.name}
        />
        <div className="flex gap-2 pt-2 overflow-x-auto">
          {product.images?.map((imagen) => (
            <img
              key={imagen}
              src={imagen}
              alt={product.name}
              className="h-16 w-16 object-cover rounded-lg"
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-gray-400">{product.brand}</p>
        <p className="text-xl font-semibold">
          {product.currency} {product.price}
        </p>
        <p className="text-warning">⭐ {product.rating}</p>
        <p>{product.description}</p>
        <span className="font-medium">Stock: {product.stock}</span>
        <div className="pt-2">
          <Button>Agregar al carrito</Button>
        </div>
      </div>
    </div>
  );
}