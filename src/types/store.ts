export type ProductCategory = '전체' | '가구' | '조명' | '오브제';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export interface ProductVariant {
  id: string;
  label: string;
  swatchHex: string;
  priceDelta: number;
  stockStatus: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, '전체'>;
  availabilityTag: string;
  price: number;
  image: string | null;
  imageAlt: string;
  description: string;
  leadTime: string;
  variants: ProductVariant[];
  specs: ProductSpec[];
  isSampleKit?: boolean;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface OrderCustomerInfo {
  name: string;
  phone: string;
  postalCode: string;
  address: string;
  paymentMethod: 'card' | 'transfer' | 'cod';
}

export interface ConfirmedOrder {
  orderNumber: string;
  createdAt: string;
  customer: OrderCustomerInfo;
  items: Array<{
    product: Product;
    variant: ProductVariant;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  shippingFee: number;
  total: number;
}
