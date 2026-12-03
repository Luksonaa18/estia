import { StaticImageData } from "next/image";

export type Service = {
  id: number;
  title: string;
  slug: string;
  description?: string;
  image?: StaticImageData;
};