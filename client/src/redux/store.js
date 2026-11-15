import { configureStore } from "@reduxjs/toolkit";
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/es/storage/index.js";
import cartReducer from "./cartSlice";
import authReducer from "./authSlice";
import ordersReducer from "./ordersSlice";
import categoriesReducer from "./categoriesSlice";
import productsReducer from "./productsSlice";

const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["user", "token"],
};

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: persistReducer(authPersistConfig, authReducer),
    categories: categoriesReducer,
    products: productsReducer,
    orders: ordersReducer,
  },
  // Mantiene los middleware de Redux Toolkit y evita advertencias por las funciones internas de Redux Persist.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
