import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};
export interface Product {
  id: number;
  name: string;
  description: string;
  brand: string;
  cover: string;
  images: string[];
  price: number;
  currency: string;
  stock: number;
  rating: number;
}