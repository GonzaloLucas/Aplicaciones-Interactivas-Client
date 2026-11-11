import axios from "axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { TOKEN_KEY } from "../config/constants";


export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
    async () => {
      const {data} = await axios.get("http://localhost:4002/cart", {
        headers: {
          "Authorization": "Bearer " + localStorage.getItem(TOKEN_KEY),
        },
      });
      return data;
    }
  );

export const fetchCartItems = createAsyncThunk(
  "cart/fetchCartItems",
    async () => {
      const {data} = await axios.get("http://localhost:4002/cart/items", {
        headers: {
          "Authorization": "Bearer " + localStorage.getItem(TOKEN_KEY),
        },
      });
      return data;
    }
  );

export const addItem = createAsyncThunk(
  "cart/addItem",
    async (newItem) => {
      const {data} = await axios.post("http://localhost:4002/cart/items", newItem, {
        headers: {
          "Authorization": "Bearer " + localStorage.getItem(TOKEN_KEY),
        },
      });
      return data;
    }
  );

export const removeItem = createAsyncThunk(
  "cart/removeItem",
    async (productId) => {
      const {data} = await axios.delete(`http://localhost:4002/cart/items/${productId}`, {
        headers: {
          "Authorization": "Bearer " + localStorage.getItem(TOKEN_KEY),
        },
      });
      return data;
    }
  );

export const updateItemQuantity = createAsyncThunk(
  "cart/updateItemQuantity",
    async (updatedItem) => {
      const {id, quantity} = updatedItem;
      const {data} = await axios.put(`http://localhost:4002/cart/items/${id}`, { quantity }, {
        headers: {
          "Authorization": "Bearer " + localStorage.getItem(TOKEN_KEY),
        },
      });
      return data;
    }
  );

export const checkout = createAsyncThunk(
  "cart/checkout",
    async () => {
      const {data} = await axios.post(
        "http://localhost:4002/orders/checkout",
        null,
        {
          headers: {
            "Authorization": "Bearer " + localStorage.getItem(TOKEN_KEY),
          },
        }
      );
      return data;
    }
  );

const cartSlice = createSlice({
  name: "cart",
  initialState: { // ESTADO INICIAL
    items: [],
    loading: false,
    error: null,
  },

  reducers: {}, // REDUCERS SINCRONOS

  extraReducers: (builder) => { // REDUCERS ASINCRONOS

    builder

      // GET CARRITO ENTERO
      // CASO PENDING: CUANDO SE INICIA LA PETICION
      .addCase(fetchCart.pending, (state) => { 
        state.loading = true;
        state.error = null;
      })

      // CASO FULFILLED: CUANDO LA PETICION SE COMPLETA CON EXITO
      .addCase(fetchCart.fulfilled, (state, action) => { 
        state.loading = false;
        state.error = null;
        state.items = action.payload; // LA RESPONSE ESTA EN EL PAYLOAD
      })

      // CASO REJECTED: CUANDO LA PETICION FALLA
      .addCase(fetchCart.rejected, (state, action) => { 
        state.loading = false;
        state.error = action.error.message; // LA RESPUESTA DE ERROR ESTA EN EL ERROR.MESSAGE
      })






      // GET ITEMS DEL CARRITO
      .addCase(fetchCartItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCartItems.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.items = action.payload;
      })
      .addCase(fetchCartItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })





      // AGREGAR ITEM AL CARRITO
      .addCase(addItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addItem.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        const index = state.items.findIndex(item => item.productId === action.meta.arg.productId);
        if (index !== -1) { // si ya esta en el carrito
          state.items[index].quantity = action.payload.quantity; // ACTUALIZAMOS EL ITEM EN EL ESTADO
        }
        else{
          state.items = [...state.items, action.payload]; // AGREGAMOS EL NUEVO ITEM AL ESTADO SIN SOBREESCRIBIR EL RESTO
        }
      })
      .addCase(addItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })





      // ELIMINAR ITEM DEL CARRITO
      .addCase(removeItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeItem.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.items = state.items.filter(item => item.productId !== action.meta.arg); // FILTRAMOS EL ITEM ELIMINADO DEL ESTADO
      })
      .addCase(removeItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })





      // ACTUALIZAR CANTIDAD DE ITEM DEL CARRITO
      .addCase(updateItemQuantity.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateItemQuantity.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        const index = state.items.findIndex(item => item.productId === action.meta.arg.id);
        if (index !== -1) {
          state.items[index] = action.payload; // ACTUALIZAMOS EL ITEM EN EL ESTADO
        }
      })
      .addCase(updateItemQuantity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })





      // CHECKOUT
      .addCase(checkout.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(checkout.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.items = []; // VACIAMOS EL CARRITO AL FINALIZAR LA COMPRA
      })
      .addCase(checkout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export default cartSlice.reducer;