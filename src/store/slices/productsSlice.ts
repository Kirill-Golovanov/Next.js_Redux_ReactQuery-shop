import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/app/types/Product";

// === localStorage ключи ===
const PRODUCTS_KEY = "myProducts_v2";
const DELETED_API_IDS_KEY = "deletedApiIds_v2";

// === Вспомогательные функции ===
const loadMyProducts = (): Product[] => {
  if (typeof window === "undefined") return [];
  try {
    const saved = localStorage.getItem(PRODUCTS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveMyProducts = (products: Product[]) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
};

const loadDeletedApiIds = (): number[] => {
  if (typeof window === "undefined") return [];
  try {
    const saved = localStorage.getItem(DELETED_API_IDS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveDeletedApiIds = (ids: number[]) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(DELETED_API_IDS_KEY, JSON.stringify(ids));
};

// === Состояние ===
interface ProductsState {
  products: Product[]; // ← только свои товары (id > 1000)
  favoriteIds: number[]; // ← избранное (любые id)
  deletedApiIds: number[]; // ← "удалённые" API товары
}

const initialState: ProductsState = {
  products: loadMyProducts(),
  favoriteIds: [],
  deletedApiIds: loadDeletedApiIds(),
};

// === Slice ===
const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    // Избранное
    toggleFavorite: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      if (state.favoriteIds.includes(id)) {
        state.favoriteIds = state.favoriteIds.filter((fid) => fid !== id);
      } else {
        state.favoriteIds.push(id);
      }
    },

    // Свои товары
    addProduct: (state, action: PayloadAction<Product>) => {
      state.products.push(action.payload);
      saveMyProducts(state.products);
    },

    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.products.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = action.payload;
        saveMyProducts(state.products);
      }
    },

    deleteProduct: (state, action: PayloadAction<number>) => {
      state.products = state.products.filter((p) => p.id !== action.payload);
      state.favoriteIds = state.favoriteIds.filter(
        (fid) => fid !== action.payload
      );
      saveMyProducts(state.products);
    },

    // Удаление API-товара (просто помечаем как удалённый)
    deleteApiProduct: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      if (!state.deletedApiIds.includes(id)) {
        state.deletedApiIds.push(id);
        saveDeletedApiIds(state.deletedApiIds);
      }
    },
  },
});

export const {
  addProduct,
  updateProduct,
  deleteProduct,
  deleteApiProduct,
  toggleFavorite,
} = productsSlice.actions;

export default productsSlice.reducer;