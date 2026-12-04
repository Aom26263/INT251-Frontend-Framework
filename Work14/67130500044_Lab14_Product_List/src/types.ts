export interface Product {
  id: string;
  name: string;
  price: number;
}

// Data sent to the server (json-server creates the id on POST)
export type ProductInput = Omit<Product, 'id'>;

// Validation messages shown under each input
export interface ProductErrors {
  name?: string;
  price?: string;
}

export interface ProductActionData {
  errors: ProductErrors;
}
