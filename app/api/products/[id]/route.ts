//api products/:id
//el parametro se llamd id
//route de la carperta [id]
/** import { Route } from "next"
import { products } from "../data";




//lista de productos
// para poder actualizar/ eliminar

let data = products;

//tipo de estructura de parametros
interface RouteParams {
    params: Promise<{ id: string }>
}

//endpoint para leer
//producto por id
export async function GET(
    request: Request,
    { params }: RouteParams
){
    // leer id
    const { id } = await params;

    // 1. CORREGIDO: Si NO hay id, retorna error 400
    if (!id) {
        return Response.json({
            status: "error",
            message: "URL incorrecto"
        }, {
            status: 400,
        });
    }

    // buscar el producto por id
    const product = data.find(p => p.id === Number(id));

    // 2. CORREGIDO: Si el producto NO existe (!product), retorna error 404
    if (!product) {
        return Response.json({
            error: true,
            message: "Producto no existe"
        }, {
            status: 404,
        });
    }

    // retornar el producto encontrado
    return Response.json(product);
}
export async function PUT(
    request: Request,
    {params}: RouteParams,
) {
   
    //leer id
    const {id} = await params;
   
    //leer body
    const body = await request.json();
   
    //buscar un producto por id
   const product =data.find(p=> p.id === Number(id));
    
   //si no existe, retormar 404
    if (!products) {
        return Response.json({
            error: "true",
            message: "Producto no existente"
        }, {
            status: 404,
        });
    }
    const updateProduct ={
        ...product,
        ...body,
    }
    //actualizar el item en en array
    data = data.map(item => item.id === Number(id) ? updateProduct: item);

    //retornar respuesta
    return Response.json({
        status: "Success",
        message: "Producto actualizado",
        product: updateProduct, 
    });
    //armar nuevo objeto
    //lo que tiene el existente
    //+ lo que recibe body
    // {...}
}**/
import { NextResponse } from "next/server";
import { getProductById, updateProduct } from "../dataSoure";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const data = await updateProduct(Number(id), body);
    //leo qué producto es (id), leo qué cambios trae la hoja (body) y se los doy al cocinero.
    return NextResponse.json({ message: "Producto actualizado", data });
  } catch (error: any) {
    console.error("ERROR AL ACTUALIZAR:", error.message || error);
    return NextResponse.json({ error: error.message || "Error al actualizar" }, { status: 500 });
  }
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> } // Declaramos params como una Promesa
) {
  try {
    // 1. Esperamos a que la promesa de params se resuelva
    const resolvedParams = await params; 
    
    // 2. Convertimos el id a número
    const id = Number(resolvedParams.id);

    // 3. Consultamos el producto en Supabase
    const product = await getProductById(id);

    if (!product) {
      return NextResponse.json({ error: "Producto no encontrado" }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error("Error en endpoint GET /api/products/[id]:", error);
    return NextResponse.json({ error: "Error al obtener el producto" }, { status: 500 });
  }
}

// 3 obtener un producto por ID
/** 
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const productId = Number(id);

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return NextResponse.json(
      { error: "Producto no encontrado" },
      { status: 404 }
    );
  }

  return NextResponse.json([product]);
}


// [4] ACTUALIZAR UN PRODUCTO POR ID (PUT / PATCH) - Opcional


export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const productId = Number(id);
  const body = await request.json();

  const index = products.findIndex((p) => p.id === productId);
  if (index === -1) {
    return NextResponse.json({ error: "Producto no encontrado para actualizar" }, { status: 404 });
  }

  products[index] = { ...products[index], ...body, id: productId };

  return NextResponse.json({
    message: "Producto actualizado correctamente",
    product: products[index],
  });
}


// 5 eliminar un producto por ID
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const productId = Number(id);

  const index = products.findIndex((p) => p.id === productId);

  if (index === -1) {
    return NextResponse.json(
      { error: "Producto no encontrado para eliminar" },
      { status: 404 }
    );
  }

  const deletedProduct = products.splice(index, 1);

  return NextResponse.json({
    message: "Producto eliminado correctamente",
    product: deletedProduct[0],
  });
}
**/
