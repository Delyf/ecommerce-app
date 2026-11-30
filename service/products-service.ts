import { Product } from "@/app/api/products/data";

//implemntar las funciones para consumir los endpoints de api/products
const API_BASE_URL = "http://localhost:3000/api/";

/**
 * Arma la rurta completa para los endpoints
 * @param path 
 * @returns path completo
 */

function getBaseUrl() {
  // En el navegador basta una ruta relativa
  if (typeof window !== "undefined") return "";
  // En Vercel (servidor) usa la URL de producción
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  // En tu computadora
  return "http://localhost:3000";
}
function getApiUrl(path: string): string{
    if(!API_BASE_URL){
        throw new Error("Falta ruta base de la API");
    }
   return `${API_BASE_URL.replace(/\/$/,"")}${path}`; 
} 

/**
 * consumir el endpoint GET:/products
 * @returns
 */

export async function getProducts(): Promise<Product[]> {
    const response = await fetch(getApiUrl("/products"),{
        cache: "no-store",
    });
    if(!response.ok){
        throw new Error(
            `Error al obtener productos: ${response.status}`
        );
    }
    return (await response.json()) as Product[];
}
//funcion para leer un producto por id desde el backend
export async function getProductByID(id: number): Promise<Product | null> {
  const response = await fetch(getApiUrl(`/products/${id}`), {
    cache: "no-store",
  });

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error(`Error al obtener producto: ${response.status}`);
  }

  const data = await response.json();
  return Array.isArray(data) ? (data[0] ?? null) : data;
}
export async function deleteProduct(id: number) {
    const response = await fetch(`${getBaseUrl()}/api/products/${id}`,{
       method: "DELETE",
    });
    if (!response.ok){
        throw new Error("Error para eliminar producto");
    }
    return response.json();
}
//buscar producto por id
export async function searchProducts(query: string = "", brand: string ="") {
    const response = await fetch(
        `${getBaseUrl()}/api/products?query=${query}&brand=${brand}`,
        {cache: "no-store"}
    );
    if(!response.ok){
        throw new Error("Error en la busqueda");
    }
    return response.json();
}