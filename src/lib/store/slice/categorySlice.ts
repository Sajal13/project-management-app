import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Category } from "@/types/response";

interface CategoryState {
  categories: Category[];
  loading: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  categories: [],
  loading: false,
  error: null
};

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    setCategories(state, action: PayloadAction<Category[]>) {
      state.categories = action.payload;
    },
  }
});

export const { setCategories } = categorySlice.actions;

export default categorySlice.reducer;