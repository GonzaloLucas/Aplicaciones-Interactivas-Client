import {configureStore} from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import authReducer from "./authSlice";
import ordersReducer from "./ordersSlice";
import categoriesReducer from "./categoriesSlice";
import productsReducer from "./productsSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    categories: categoriesReducer,
    products: productsReducer,
    orders: ordersReducer,
  },
});