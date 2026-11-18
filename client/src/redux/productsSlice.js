import axios from "axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL } from "../config/constants";
import { updateCategory } from "./categoriesSlice";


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

// Las escrituras devuelven el detalle; los listados necesitan además la portada.
function productWithCover(product) {
  if (!product.images) return product;
  const cover = product.images.find((image) => image.esPortada) || product.images[0];
  return { ...product, categoryId: product.category?.id ?? product.categoryId, portadaBase64: cover?.file || null };
}

function updateStoredProduct(state, product) {
  const updated = productWithCover(product);
  const lists = [state.items, state.catalog.items, ...Object.values(state.categoryProducts)];
  lists.forEach((list) => {
    const index = list.findIndex((item) => item.id === updated.id);
    if (index !== -1) list[index] = { ...list[index], ...updated };
  });
  if (state.selectedProduct?.id === updated.id) {
    state.selectedProduct = { ...state.selectedProduct, ...updated };
  }
  // Si cambió de categoría, no debe seguir en el listado de la anterior.
  if (updated.category) {
    Object.keys(state.categoryProducts).forEach((id) => {
      if (String(updated.category.id) !== id) {
        state.categoryProducts[id] = state.categoryProducts[id].filter((item) => item.id !== updated.id);
      }
    });
  }
}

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
        updateStoredProduct(state, action.payload);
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
        state.items = [...state.items, productWithCover(action.payload)]; // AGREGAMOS EL NUEVO PRODUCTO AL ESTADO SIN SOBREESCRIBIR EL RESTO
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
        updateStoredProduct(state, action.payload);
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
        updateStoredProduct(state, action.payload);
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
        const id = action.meta.arg;
        state.items = state.items.filter((item) => item.id !== id);
        state.catalog.items = state.catalog.items.filter((item) => item.id !== id);
        Object.keys(state.categoryProducts).forEach((categoryId) => {
          state.categoryProducts[categoryId] = state.categoryProducts[categoryId].filter((item) => item.id !== id);
        });
        if (state.selectedProduct?.id === id) state.selectedProduct = null;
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
        const { productId, imageId } = action.meta.arg;
        const product = state.selectedProduct?.id === productId
          ? state.selectedProduct
          : state.items.find((item) => item.id === productId);
        if (product?.id === productId && product.images) {
          const images = product.images.filter((image) => image.id !== imageId);
          if (images.length && !images.some((image) => image.esPortada)) {
            images[0].esPortada = true;
          }
          updateStoredProduct(state, { ...product, images });
        }
      })

      // CASO REJECTED: CUANDO LA PETICION FALLA
      .addCase(deleteProductImage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        const { id, name, description } = action.payload;
        const category = { id, name, description };
        const lists = [state.items, state.catalog.items, ...Object.values(state.categoryProducts)];
        lists.forEach((list) => {
          list.forEach((product) => {
            if (product.category?.id === category.id) product.category = category;
          });
        });
        if (state.selectedProduct?.category?.id === category.id) {
          state.selectedProduct.category = category;
        }
      });
  },
});

export default productsSlice.reducer;

