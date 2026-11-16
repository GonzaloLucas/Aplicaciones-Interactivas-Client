import axios from "axios"; // comunicacion con el backend
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL } from "../config/constants";

export const fetchCategories = createAsyncThunk(
  // obtenemos todas las categorias
  "categories/fetchCategories",
  async (_, { getState }) => {
    const { data } = await axios.get(`${API_URL}/categories`, {});

    return data.content; // devuelve objeto paginado del back, por eso accedemos a data.content, al finalizar , se recibe el array mediante action.payload
  },
);

export const createCategory = createAsyncThunk(
  "categories/createCategory",
  async (newCategory, { getState }) => {
    const { data } = await axios.post(
      // peticion para crear categoria
      `${API_URL}/categories`,
      newCategory,
      {
        headers: {
          Authorization: "Bearer " + getState().auth.token,
        },
      },
    );

    return data; //categoria q respondio el back
  },
);

export const updateCategory = createAsyncThunk(
  "categories/updateCategory",
  async (updatedCategory, { getState }) => {
    const { id, name, description, imageBase64 } = updatedCategory;

    const { data } = await axios.put(
      `${API_URL}/categories/${id}`,
      { name, description, imageBase64 },
      {
        headers: {
          Authorization: "Bearer " + getState().auth.token,
        },
      },
    );

    return data;
  },
);

export const deleteCategory = createAsyncThunk(
  "categories/deleteCategory",
  async (id, { getState }) => {
    await axios.delete(`${API_URL}/categories/${id}`, {
      headers: {
        Authorization: "Bearer " + getState().auth.token,
      },
    });

    return id;
  },
);

const initialState = {
  categories: [], // guarda categorias del back
  loading: false,
  error: null,
};

const categorySlice = createSlice({
  name: "categories",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // CREAR CATEGORIA
      .addCase(createCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categories.push(action.payload);
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      //MODIFICAR UNA CATEGORIA
      .addCase(updateCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.categories.findIndex(
          // busca posicion de la categoria que queremos modifcar
          (category) => category.id === action.payload.id,
        );

        if (index !== -1) {
          // reemplazamos la categoria encontrada por la q devolvio el back
          state.categories[index] = action.payload;
        }
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // ELIMINAR UNA CATEGORIA
      .addCase(deleteCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.loading = false;

        state.categories = state.categories.filter(
          // filte genera un nuevo array con los elementos q cumple la condicion
          (category) => category.id !== action.payload,
        );
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default categorySlice.reducer; // exporta para poder usarlo en el store
