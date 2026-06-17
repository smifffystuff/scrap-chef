export type PantryItem = {
  id: string;
  name: string;
};

export type PantryState = {
  items: PantryItem[];
  addItem: (name: string) => void;
  removeItem: (id: string) => void;
};
