export interface ProductDTO {
  id: number;
  name: string;
  category: string;
  unitType: string;
  stockId: number | null;
  currentQuantity: number | null;
  minThreshold: number | null;
  price: number;
}
