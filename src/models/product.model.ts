export interface Product {
  id: number;
  title: string;
  imgSrc: string;
  price: number;
  description: string;
  categoryId: number;
  features: string[];
  createdAt: string;
  updatedAt: string;
}

export type ProductsByCategoryResponse = {
  data: Product[];
};

export type ProductResponse = {
  data: Product;
};
