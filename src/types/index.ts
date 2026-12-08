export interface Product {
  id: string;
  name: string;
  description: string;
  specifications: Record<string, string>;
}
export interface ExhibitionStand {
  id: string;
  number: string;
  name: string;
  company: string;
  category: string;
  description: string;
  position: [number, number, number];
  rotation: number;
  size: { width: number; depth: number; height: number };
  color: string;
  status: 'occupied' | 'available';
  products: Product[];
}
