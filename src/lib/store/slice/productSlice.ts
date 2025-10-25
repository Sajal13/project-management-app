import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/types/response";

interface ProductState {
  products: Product[];
  currentProduct: Product | null;
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  currentProduct: null,
  loading: false,
  error: null
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setProducts(state, action: PayloadAction<Product[]>) {
      state.products = action.payload;
    },
    setProduct(state, action: PayloadAction<Product>) {
      state.currentProduct = action.payload;
    }
  }
});

export const { setProducts } = productSlice.actions;

export default productSlice.reducer;