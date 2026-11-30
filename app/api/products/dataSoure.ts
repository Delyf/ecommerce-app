import "server-only";
import { createClient } from "../../../utils/supabase/server";// Ajusta la ruta si tu archivo server.ts está en otra carpeta
import { cookies } from "next/headers";
import { Product } from "./data";

//INTERMEDIARIO ENTRE SUPABASE Y EL CODIGO 

// en este archivo implementar la conexion con supabase (server) e implementar CRUD + buscar
export async function addProduct(productData: any) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
//crea la conexión a supabase
  const { data, error } = await supabase
    .from("Products")
    .insert([productData]) //NO COINCIDE CON UN ID PORQUE ES NUEVO
    .select();

  if (error) {
    throw new Error(error.message);
  }
  return data;
}

export async function getAllProducts(): Promise<Product[]> {
  //btener las cookies y crear el cliente de Supabase
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  //Hacer el query para todos los productos
  const { data, error } = await supabase
  .from("Products")
  .select("*");
//devuelve data o error si algo falla
  if (error) {
    console.error("Error al obtener productos:", error);
    return [];
  }

  return data as Product[];
}

export async function updateProduct(id: number, productData: any) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("Products") 
    .update(productData)
    .eq("id", id) //REQUIERE QUE SE ACTUALICE CON SU ID
    .select();

  if (error) {
    throw new Error(error.message);
  }

  if (!data || data.length === 0) {
    throw new Error("No se actualizó ningún producto o las políticas RLS lo bloquearon");
  }

  return data;
}

export async function getProductById(id: number): Promise<Product> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const numericId = Number(id);

  const { data, error } = await supabase
    .from("Products")
    .select("*")
    .eq("id", numericId) //CONDICION
    .single();

  if (error) {
    console.error("Error en Supabase:", error);
    throw new Error(error.message);
  }

  return data as Product;
}
