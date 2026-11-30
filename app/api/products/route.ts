

//endpoints: ruta para acceder a un recurso, definido por un tipo GET, POST, PATCH, DELETE
//retorna un JSOn con una propoiedad llamada
//saludo, con el valor "¡Hola Mundo!"

import { NextResponse } from "next/server";
import { getAllProducts, addProduct } from "./dataSoure"; // 1. Importamos la función para guardar

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newProduct = await addProduct(body);

    return NextResponse.json({ message: "Producto guardado con éxito", data: newProduct }, { status: 201 });
  } catch (error: any) {

    console.error("DETALLE DEL ERROR EN SUPABASE:", error.message || error);
    return NextResponse.json({ error: error.message || "Error al guardar" }, { status: 500 });
  }
}
 //cuando llega el fetch se ejecuta el Get, llama a getAllProducts del DS y espera ya qu consulta la base de datos y esto tarda un poco 
export async function GET() {
  try {
    const products = await getAllProducts();
    return NextResponse.json(products);
  } catch (error) {
    //devuelve los productos a la pagina
    return NextResponse.json({ error: "Error al obtener los productos" }, { status: 500 });
  }
}


// 1 listar los productos y 6 buscar por nombre o marca

/**export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query")?.toLowerCase() || "";
  const brand = searchParams.get("brand")?.toLowerCase() || "";

  const filteredProducts = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(query);
    const matchesBrand = product.brand.toLowerCase().includes(brand);
    
    if (query && brand) {
      return matchesName && matchesBrand;
    }
    return matchesName || matchesBrand;
  });

  return NextResponse.json(filteredProducts);
}/** */
/** 

// 2 agregar un producto
export async function POST(request: Request) {
  const body = await request.json();

  const newProduct = {
    ...body,
    id: new Date().getTime(), // timestamp como id único
  };

  products.push(newProduct);

  return NextResponse.json({
    status: "Success",
    message: "Producto agregado",
    product: newProduct,
  });
}

/** 
import { NextResponse } from "next/server";
import { products } from "./data";
import { error } from "console";

export async function GET(request: Request) {
  const {searchParams} = new URL(request.url);
  const query = searchParams.get("query")?.toLowerCase()||"";
  const brand = searchParams.get("brand")?.toLowerCase()||"";

  //arreglo de productos
 const filteredProducts = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(query);
    const matchesBrand = product.brand.toLowerCase().includes(brand);
    
    if (query && brand) {
      return matchesName && matchesBrand;
    }
    return matchesName || matchesBrand;
  });

  return NextResponse.json(filteredProducts);
}//retormna un JSON con la lista de productos

//endpoint para agregar un producto
//POST
//validar la informacion
//agregar lista de productos
//responder que se agrego un producto
export async function POST(request: Request){
    //leer la informacion del producto que vienen en el request
    const body = await request.json();

    console.log(body);
    const newProduct ={
      ...body, //tomar todo lo que contienen body
      id: (new Date()).getTime(),//timestamp

    }
    //los ... es el spreand dek operador
    products.push(newProduct); //agregar el producto al array products
    
    return Response.json({
        status: "Success",
        message: "Producto agregado",
        product: newProduct, //devolver elproducto agregado
    });
  }
    //eliminar por ID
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

*/