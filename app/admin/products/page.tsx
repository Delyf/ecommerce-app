"use client"
import React, { useEffect, useState } from "react"
import Link from "next/link";

// ADMINISTRACIÓN PRINCIPAL
export default function AdminProductsPage() {
//*Aqui se creo la pagina de administracion donde se vidusalizan todos los productos en forma de columnas y se pueden editar los productos o agregar uno nuevo, este de agregar uno nuevo lo vamos a conectar con el dashboard de new para que nos lleve al formulario que creamos ahi, y el boton de editar tambien lo llevaremos a una seccion donde podamos hacer la ediciion del producto y se guarden los cambios//*


//mostrar productos 
const [products, setProducts] = useState([]); //guarda en products lo que tenemos y usa setproducts para actualizarlo

useEffect(()=>{ //ejectuta el codigo cunado la pagina se abre por primera vez
    fetch("/api/products") //convierte la a .json y la manda a setproducts 
    .then((res) => res.json())
    .then((data) => setProducts(data))//COLOCA ESOS DATOS EN UN ARREGLO
    .catch((err) => console.error(err));
}, []);//Los corchetes vacíos [] significan que solo se ejecuta una vez al cargar la página
//Lista con el .map, cuando ya esten guardados se pueden recorrer para mostrarlos
return (
  <div className="p-6">
    <h1>Administración de Productos</h1>
    <div className="my-4">
      <Link href="/dashboard/products/new" className="bg-blue-500 text-white px-4 py-2 rounded">
        + Agregar Nuevo Producto
      </Link>
    </div>

   
    {products.map((product) => ( 
      <div key={product.id} className="border p-4 my-2 rounded">
        <p>{product.name}</p>
        <p>{product.price}</p>
         
        <Link href={`/admin/products/${product.id}/edit`} className="bg-blue-200 text-white px-2 py-0.5 rounded">Editar</Link> 
      </div>
    ))}
  </div>
);
}//EL MAP RECORRE UNO POR UNO LOS "OBJETOS" Y RECUPERA SUS "ELEMNTOS"
/*  /*recorre el arreglo y crea un bloque por producto */
//en esta parte se usa el id del producto para que arme la direccion
// //SE CREA EL LINK (DEL BOTON EDITAR EN ESTE CASO)