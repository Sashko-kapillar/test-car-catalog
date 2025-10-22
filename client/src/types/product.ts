export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  imageUrl?: string;
  description?: string;
}

// Параметри для запиту списку продуктів
export type GetProductsParams = {
  brand?: string;
  search?: string;
};

// Універсальний тип результату API
export type ApiResult<T> = {
  data?: T;
  error?: string;
  success?: boolean;
};
