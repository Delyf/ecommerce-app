export interface Product
{
 id: number,
 name: string,
 description: string,
 brand: string,
 images: string[],
 cover: string,
 price: number,
 currency: string,
 stock: number,
 rating: number,
 }

 //aray tenporal con productos

 export const products: Product[] =[
    {
       id: 1,
        name: "Motorcrossed Knee High Boots - Black",
    description: "Break the rules with every step in these padded knee high moto boots. Crafted from black faux leather, they feature pointed toes, sleek stiletto heels, and quilted moto inspired panels for cyberpunk, punk, and statement streetwear looks.",
        brand: "Generation Kiss®",
        images: [
            "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/macbook-air-size-select-202601-13inch_FMT_WHH?wid=690&hei=720&fmt=jpeg",
            "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/macbook-air-size-unselect-202601-gallery-1_FMT_WHH?wid=690&hei=720&fmt=p-jpg",
        ],
        cover: "https://azure-cdn.macstoreonline.com.mx/macstorecontent/sku/COMAPP1260_FZ.jpg",
        price: 2378.00,
        currency:"MXN",
        stock: 10,
        rating: 4.5,
    },
  {
    id: 2,
            name: "The Beckham",
    description: "Make a bold statement with this structured tote featuring a striking Union-inspired panel design accented with metallic studs. Crafted with a sleek, polished finish and sturdy double handles, this bag blends edgy attitude with everyday functionality.",
        brand: "The Beckham",
        images: [
            "https://i.blogs.es/a4ae1a/nueva-apple-macbok-pro-14-pulgadas-chip-m5-2025-lanzamiento-precio-mexico-caracteristicas-ficha-tecnica/500_333.jpeg",
            "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mac-macbook-pro-size-unselect-202601-gallery-1_FMT_WHH?wid=690&hei=720&fmt=jpeg",
        ],
        cover: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/macbook-pro-14-inch-m5.png",
        price: 1640.00,
        currency:"MXN",
        stock: 10,
        rating: 5.0,
  },
];