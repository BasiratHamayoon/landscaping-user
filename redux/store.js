import { configureStore } from '@reduxjs/toolkit';
import productReducer from '@/redux/slices/productSlice';
import serviceReducer from '@/redux/slices/serviceSlice';
import cartReducer from '@/redux/slices/cartSlice';
import areaReducer from '@/redux/slices/areaSlice';

export const store = configureStore({
  reducer: {
    products: productReducer,
    services: serviceReducer,
    cart: cartReducer,
    areas: areaReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;