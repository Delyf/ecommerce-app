import { Button, Card } from "@heroui/react";
import Link from "next/link";
import { getProducts } from "@/service/products-service";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-end mb-6">
        <Link
          href="/dashboard/products"
          className="rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Administrar productos
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <Link
            className="block"
            key={product.id}
            href={`/products/${product.id}`}
          >
            <Card className="h-full w-full">
              <div className="relative h-64 w-full overflow-hidden rounded-2xl">
                <img
                  alt={product.name}
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain select-none"
                  loading="lazy"
                  src={product.cover}
                />
              </div>
              <div className="flex flex-1 flex-col gap-3">
                <Card.Header className="gap-1">
                  <Card.Title className="pe-8">{product.name}</Card.Title>
                </Card.Header>
                <Card.Footer className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="pb-4">
                      {product.currency} {product.price}
                    </p>
                    <Button className="w-full sm:w-auto">
                      Detalles del producto
                    </Button>
                  </div>
                </Card.Footer>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}