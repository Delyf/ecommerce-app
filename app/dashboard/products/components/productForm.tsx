"use client";
import { Product } from "@/types";
import { Button, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { useRouter } from "next/navigation";
import React, { SyntheticEvent } from "react";

interface Props {
  product?: Product;
}

export function ProductForm({ product }: Props) {
  const router = useRouter();

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const productData = {
      name: formData.get("name") as string,
      descripción: formData.get("descripción") as string,
      brand: formData.get("brand") as string,
      price: Number(formData.get("price")),
      stokc: Number(formData.get("stokc")),
      cover: formData.get("cover") as string,
      currency: "MXN",
      raiting: 5,
    };

    // Determinamos si es edición o creación
    const isEditing = product && product.id;
    const url = isEditing ? `/api/products/${product.id}` : "/api/products";
    const method = isEditing ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      });

      if (response.ok) {
        alert(isEditing ? "¡Producto actualizado con éxito!" : "¡Producto guardado con éxito!");
        router.push("/admin/products");
        router.refresh();
      } else {
        alert("Hubo un error al procesar la solicitud.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error de conexión con el servidor.");
    }
  }

  return (
    <Form className="flex w-96 flex-col gap-4" onSubmit={handleSubmit}>
      <TextField
        isRequired
        name="name"
        type="text"
        defaultValue={product?.name || ""}
      >
        <Label>Nombre del Producto</Label>
        <Input placeholder="Ej. Botas militares" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="descripción"
        type="text"
        defaultValue={product?.description || ""}
      >
        <Label>Descripción</Label>
        <Input placeholder="Detalles del producto..." />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="brand"
        type="text"
        defaultValue={product?.brand || ""}
      >
        <Label>Marca</Label>
        <Input placeholder="Ej. Current Mood" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="price"
        type="number"
        defaultValue={product?.price?.toString() || ""}
      >
        <Label>Precio ($)</Label>
        <Input placeholder="1500" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="stokc"
        type="number"
        defaultValue={product?.stock?.toString() || ""}
      >
        <Label>Stock</Label>
        <Input placeholder="100" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="cover"
        type="url"
        defaultValue={product?.cover || ""}
      >
        <Label>URL de la Imagen</Label>
        <Input placeholder="https://..." />
        <FieldError />
      </TextField>

      <div className="flex gap-2 mt-2">
        <Button type="submit">
          Guardar Producto
        </Button>
        <Button type="reset" variant="secondary">
          Limpiar
        </Button>
      </div>
    </Form>
  );
}
//en supabase se debe ver el producto regstrado ☝️👽
//que aparezca un link para editar el producto ya existente 

//funcion para leeer los datos del formulario(no IA yopis 😼🙊👽)