import type { StaticImageData } from "next/image";

export interface CustomImageType {
  name: string ;
  staticimg: StaticImageData ;
  url?: string ;
}