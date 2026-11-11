import {configureStore} from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import authReducer from "./authSlice";
import ordersReducer from "./ordersSlice";
import categoriesReducer from "./categoriesSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
    categories:categoriesReducer
  },
});