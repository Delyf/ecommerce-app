import Link from "next/link";
import { getProducts } from "@/service/products-service";
import { Table } from "@heroui/react";

export default async function ProductsPage() {
  const productsData = await getProducts();

  return (
    <main className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Productos</h1>
        <Link
          href="/dashboard/products/new"
          className="rounded-full bg-green-600 px-5 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          Agregar producto
        </Link>
      </div>

      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label="Tabla de productos">
            <Table.Header>
              <Table.Column isRowHeader id="name">Nombre del Producto</Table.Column>
              <Table.Column id="description">Descripción</Table.Column>
              <Table.Column id="brand">Marca</Table.Column>
              <Table.Column id="price">Precio</Table.Column>
              <Table.Column id="stock">Stock</Table.Column>
              <Table.Column id="actions">Acciones</Table.Column>
            </Table.Header>
            <Table.Body>
              {productsData.map((product) => (
                <Table.Row key={product.id} id={product.id}>
                  <Table.Cell>{product.name}</Table.Cell>
                  <Table.Cell>{product.description}</Table.Cell>
                  <Table.Cell>{product.brand}</Table.Cell>
                  <Table.Cell>
                    {product.price} {product.currency}
                  </Table.Cell>
                  <Table.Cell>{product.stock}</Table.Cell>
                  <Table.Cell>
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="rounded-full bg-blue-600 px-4 py-1 text-sm text-white hover:bg-blue-700"
                    >
                      Editar
                    </Link>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </main>
  );
}