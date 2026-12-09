
export type Product = {
  name: string;
  image?: string | null;
  category?: string;
  price?: number | string | null;
  unit?: string;
  from_farm?: string;
  in_season?: boolean;
  stock_low?: boolean;
  labels?: string[];
};

export type ProductFilter = 'all' | 'fresh' | 'farm' | 'offers';
