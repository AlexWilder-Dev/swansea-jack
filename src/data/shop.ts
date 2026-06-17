/**
 * Shop — commerce platform = Shopify (confirmed). Catalogue is small (the
 * Golden Boy lager + merch). At go-live the "Buy" actions connect to the
 * Shopify store (Buy Buttons or headless). For this demo the products are
 * [PLACEHOLDERS] and the links point at a to-be-supplied store URL.
 */

export type Product = {
  id: string;
  name: string; // [PLACEHOLDER] unless it's the known Golden Boy
  featured?: boolean;
};

/** Replace the store URL at go-live: [SHOPIFY / EXISTING SHOP URL — to supply]. */
export const SHOP_URL = "#shopify-store";

export const products: Product[] = [
  { id: "golden-boy", name: "The Golden Boy", featured: true },
  { id: "p1", name: "[PRODUCT 1]" },
  { id: "p2", name: "[PRODUCT 2]" },
  { id: "p3", name: "[PRODUCT 3]" },
  { id: "p4", name: "[PRODUCT 4]" },
  { id: "p5", name: "[PRODUCT 5]" },
  { id: "p6", name: "[PRODUCT 6]" },
];
