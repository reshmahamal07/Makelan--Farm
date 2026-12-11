// The shape of the menu data. Same fields as the course API's /items answer.

/** Only these three values are allowed: a union of exact strings. */
export type Diet = 'vegan' | 'gluten-free' | 'lactose-free';

export type Item = {
  id: string;
  name: string;
  price: number | null;   // null: no fixed price, "Ask at the counter"
  diets: Diet[];
  image: string | null;
};

/** What the filter buttons can choose: everything, or one diet. */
export type Filter = 'all' | Diet;

/** The filter buttons, in order. */
export const FILTERS: Filter[] = ['all', 'vegan', 'gluten-free', 'lactose-free'];
