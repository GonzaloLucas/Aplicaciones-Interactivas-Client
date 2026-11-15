import axios from "axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL } from "../config/constants";

const authHeaders = (token) => ({
  headers: { Authorization: "Bearer " + token },
});

const getErrorMessage = (error) => {
  if (!error.response) return "No se pudo conectar con la API.";
  if (error.response.status === 401)
    return "La sesión no es válida o venció. Volvé a iniciar sesión.";
  if (error.response.status === 403)
    return "No tenés permiso para realizar esta operación.";
  return "No se pudo completar la operación. Intentá nuevamente.";
};

// GET /orders (administrador: todas las órdenes)
export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (_, { getState }) => {
    const token = getState().auth.token;
    const { data } = await axios
      .get(`${API_URL}/orders`, authHeaders(token))
      .catch((error) => {
        throw new Error(getErrorMessage(error));
      });
    return data.content || [];
  }
);

// GET /orders/my-orders (las órdenes del usuario logueado)
export const fetchMyOrders = createAsyncThunk(
  "orders/fetchMyOrders",
  async (_, { getState }) => {
    const token = getState().auth.token;
    const { data } = await axios
      .get(`${API_URL}/orders/my-orders`, authHeaders(token))
      .catch((error) => {
        throw new Error(getErrorMessage(error));
      });
    return data.content || [];
  }
);

const ordersSlice = createSlice({
  name: "orders",
  initialState: {
    items: [], // todas las órdenes (admin)
    myItems: [], // mis órdenes (usuario)
    loading: false,
    error: null,
  },

  reducers: {}, // REDUCERS SINCRONOS

  extraReducers: (builder) => {
    // REDUCERS ASINCRONOS
    builder

      // GET TODAS LAS ORDENES (ADMIN)
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.items = action.payload; // LA RESPONSE ESTA EN EL PAYLOAD
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // GET MIS ORDENES
      .addCase(fetchMyOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.myItems = action.payload;
      })
      .addCase(fetchMyOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default ordersSlice.reducer;
