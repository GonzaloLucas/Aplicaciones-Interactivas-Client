import axios from "axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL } from "../config/constants";


export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const { data } = await axios.get(`${API_URL}/products`);
    return data.content || data;
  }
);

export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (id) => {
    const { data } = await axios.get(`${API_URL}/products/${id}`);
    return data;
  }
);

export const fetchAdvancedProducts = createAsyncThunk(
  "products/fetchAdvancedProducts",
  async ({
    page = 1,
    size = 9,
    searchTerm,
    categoryId,
    priceRange,
    sortType,
  } = {}) => {
    const params = new URLSearchParams({ page: Math.max(0, page - 1), size });

    const agregar = (clave, valor) => {
      if (valor !== undefined && valor !== null && valor !== "") {
        params.set(clave, valor);
      }
    };

    agregar("name", searchTerm);
    agregar("categoryId", categoryId);
    agregar("minPrice", priceRange?.min);
    agregar("maxPrice", priceRange?.max);
    agregar("sortType", sortType);

    const { data } = await axios.get(
      `${API_URL}/products/search/advanced?${params}`
    );
    return data;
  }
);

export const fetchProductsByCategory = createAsyncThunk(
  "products/fetchProductsByCategory",
  async ({ categoryId, page = 0, size = 10 }) => {
    const params = new URLSearchParams({ page, size });
    const { data } = await axios.get(
      `${API_URL}/products/search/category/${categoryId}?${params}`
    );
    return { categoryId, content: data?.content || [] };
  }
);

export const createProduct = createAsyncThunk(
  "products/createProduct",
  async ({ fields, files = [] }, { getState }) => {
    const body = new FormData();
    ["name", "description", "price", "stock", "categoryId"].forEach((key) =>
      body.append(key, fields[key])
    );
    files.forEach((file) => body.append("files", file));

    const { data } = await axios.post(`${API_URL}/products`, body, {
      headers: {
        "Authorization": "Bearer " + getState().auth.token,
      },
    });
    return data;
  }
);

export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ id, fields, files = [] }, { getState }) => {
    const body = new FormData();
    ["name", "description", "price", "stock", "categoryId"].forEach((key) =>
      body.append(key, fields[key])
    );
    files.forEach((file) => body.append("files", file));

    const { data } = await axios.put(`${API_URL}/products/${id}`, body, {
      headers: {
        "Authorization": "Bearer " + getState().auth.token,
      },
    });
    return data;
  }
);

export const applyProductDiscount = createAsyncThunk(
  "products/applyProductDiscount",
  async ({ id, discountPercentage }, { getState }) => {
    const { data } = await axios.put(
      `${API_URL}/products/${id}/discount`,
      { discountPercentage: Number(discountPercentage) },
      {
        headers: {
          "Authorization": "Bearer " + getState().auth.token,
        },
      }
    );
    return data;
  }
);

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id, { getState }) => {
    const { data } = await axios.delete(`${API_URL}/products/${id}`, {
      headers: {
        "Authorization": "Bearer " + getState().auth.token,
      },
    });
    return data;
  }
);

export const deleteProductImage = createAsyncThunk(
  "products/deleteProductImage",
  async ({ productId, imageId }, { getState }) => {
    const { data } = await axios.delete(
      `${API_URL}/products/${productId}/images/${imageId}`,
      {
        headers: {
          "Authorization": "Bearer " + getState().auth.token,
        },
      }
    );
    return data;
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: { // ESTADO INICIAL
    items: [],
    selectedProduct: null,
    catalog: {
      items: [],
      totalPages: 1,
    },
    categoryProducts: {},
    loading: false,
    error: null,
  },

  reducers: {}, // REDUCERS SINCRONOS

  extraReducers: (builder) => { // REDUCERS ASINCRONOS

    builder

      // GET TODOS LOS PRODUCTOS
      // CASO PENDING: CUANDO SE INICIA LA PETICION
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // CASO FULFILLED: CUANDO LA PETICION SE COMPLETA CON EXITO
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.items = action.payload; // LA RESPONSE ESTA EN EL PAYLOAD
      })

      // CASO REJECTED: CUANDO LA PETICION FALLA
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message; // LA RESPUESTA DE ERROR ESTA EN EL ERROR.MESSAGE
      })


      // GET PRODUCTO POR ID
      // CASO PENDING: CUANDO SE INICIA LA PETICION
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // CASO FULFILLED: CUANDO LA PETICION SE COMPLETA CON EXITO
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.selectedProduct = action.payload;
      })

      // CASO REJECTED: CUANDO LA PETICION FALLA
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })


      // GET BUSQUEDA AVANZADA Y FILTROS DE PRODUCTOS
      // CASO PENDING: CUANDO SE INICIA LA PETICION
      .addCase(fetchAdvancedProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // CASO FULFILLED: CUANDO LA PETICION SE COMPLETA CON EXITO
      .addCase(fetchAdvancedProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.catalog.items = action.payload?.content || [];
        state.catalog.totalPages = action.payload?.totalPages || 1;
      })

      // CASO REJECTED: CUANDO LA PETICION FALLA
      .addCase(fetchAdvancedProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })


      // GET PRODUCTOS POR CATEGORIA
      // CASO PENDING: CUANDO SE INICIA LA PETICION
      .addCase(fetchProductsByCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // CASO FULFILLED: CUANDO LA PETICION SE COMPLETA CON EXITO
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.categoryProducts[action.payload.categoryId] = action.payload.content;
      })

      // CASO REJECTED: CUANDO LA PETICION FALLA
      .addCase(fetchProductsByCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })


      // CREAR NUEVO PRODUCTO
      // CASO PENDING: CUANDO SE INICIA LA PETICION
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // CASO FULFILLED: CUANDO LA PETICION SE COMPLETA CON EXITO
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.items = [...state.items, action.payload]; // AGREGAMOS EL NUEVO PRODUCTO AL ESTADO SIN SOBREESCRIBIR EL RESTO
      })

      // CASO REJECTED: CUANDO LA PETICION FALLA
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })


      // ACTUALIZAR PRODUCTO EXISTENTE
      // CASO PENDING: CUANDO SE INICIA LA PETICION
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // CASO FULFILLED: CUANDO LA PETICION SE COMPLETA CON EXITO
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id
        );
        if (index !== -1) {
          state.items[index] = action.payload; // ACTUALIZAMOS EL PRODUCTO EN EL ESTADO
        }
        if (state.selectedProduct?.id === action.payload.id) {
          state.selectedProduct = action.payload;
        }
      })

      // CASO REJECTED: CUANDO LA PETICION FALLA
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })


      // APLICAR DESCUENTO A PRODUCTO
      // CASO PENDING: CUANDO SE INICIA LA PETICION
      .addCase(applyProductDiscount.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // CASO FULFILLED: CUANDO LA PETICION SE COMPLETA CON EXITO
      .addCase(applyProductDiscount.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        const updatedId = action.payload?.id ?? action.meta.arg.id;
        const index = state.items.findIndex((item) => item.id === updatedId);
        if (index !== -1) {
          state.items[index] = action.payload || {
            ...state.items[index],
            discountPercentage: Number(action.meta.arg.discountPercentage),
          };
        }
      })

      // CASO REJECTED: CUANDO LA PETICION FALLA
      .addCase(applyProductDiscount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })


      // ELIMINAR PRODUCTO
      // CASO PENDING: CUANDO SE INICIA LA PETICION
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // CASO FULFILLED: CUANDO LA PETICION SE COMPLETA CON EXITO
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.items = state.items.filter((item) => item.id !== action.meta.arg); // FILTRAMOS EL PRODUCTO ELIMINADO DEL ESTADO
      })

      // CASO REJECTED: CUANDO LA PETICION FALLA
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })


      // ELIMINAR IMAGEN DE PRODUCTO
      // CASO PENDING: CUANDO SE INICIA LA PETICION
      .addCase(deleteProductImage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // CASO FULFILLED: CUANDO LA PETICION SE COMPLETA CON EXITO
      .addCase(deleteProductImage.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        if (
          state.selectedProduct &&
          state.selectedProduct.id === action.meta.arg.productId
        ) {
          state.selectedProduct.images = (
            state.selectedProduct.images || []
          ).filter((image) => image.id !== action.meta.arg.imageId);
        }
      })

      // CASO REJECTED: CUANDO LA PETICION FALLA
      .addCase(deleteProductImage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default productsSlice.reducer;

