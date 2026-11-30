import { getProducts } from '@/service/products-service';
import { Table } from '@heroui/react';

export default async function ProductsPage(){
    const productsData = await getProducts(); 
//vista con todos los productos en forma de tabla
return(
  <main>
    <h1>Productos</h1>
  <Table>
    <Table.ScrollContainer>
      <Table.Content aria-label="Example table">
        <Table.Header>
          <Table.Column>Nombre del Producto</Table.Column>
          <Table.Column>Descripción</Table.Column>
          <Table.Column>Marca</Table.Column>
          <Table.Column>Precio</Table.Column>
          <Table.Column>Stock</Table.Column>
        </Table.Header>
        <Table.Body>
            {productsData.map((product)=>( 
                <Table.Row key={product.id}>
                    <Table.Cell>{product.name}</Table.Cell>
                    <Table.Cell>{product.description}</Table.Cell> //para que no este todo el texto sino solo 120 palabras
                    <Table.Cell>{product.brand}</Table.Cell>// agregar boton para editar el productos
                    <Table.Cell>{product.price}{product.currency}</Table.Cell>
                    <Table.Cell>{product.stock}</Table.Cell>
                </Table.Row>
            ))}
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>

  </main>
);
}