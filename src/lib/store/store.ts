import { api } from '@/lib/features/api';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slice/authSlice';
import categoryReducer from './slice/categorySlice';
import productReducer from './slice/productSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      category: categoryReducer,
      product: productReducer,
      [api.reducerPath]: api.reducer
    },
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware().concat(api.middleware)
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
