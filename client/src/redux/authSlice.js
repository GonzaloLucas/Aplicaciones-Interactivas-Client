import axios from "axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_URL, TOKEN_KEY, USER_KEY } from "../config/constants";

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function getUser() {
  if (!localStorage.getItem(TOKEN_KEY)) {
    localStorage.removeItem(USER_KEY);
    return null;
  }
  try {
    const user = JSON.parse(localStorage.getItem(USER_KEY));
    if (user?.email) return user;
  } catch {}
  logout();
  return null;
}

export const fetchUser = createAsyncThunk(
  "auth/fetchUser",
  async (token, { dispatch }) => {
    try {
      const { data } = await axios.get(`${API_URL}/api/v1/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(data));
      return data;
    } catch (error) {
      if (!error.response) throw new Error("No se pudo conectar con la API.");
      if (error.response.status === 401) {
        if (localStorage.getItem(TOKEN_KEY) === token) {
          logout();
          dispatch(clearUser());
        }
        throw new Error("La sesión no es válida. Volvé a iniciar sesión.");
      }
      throw new Error("No se pudieron obtener los datos de la cuenta.");
    }
  },
);

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }) => {
    const { data } = await axios
      .post(`${API_URL}/api/v1/auth/authenticate`, { email, password })
      .catch((error) => {
        if (!error.response) throw new Error("No se pudo conectar con la API.");
        if ([400, 401, 403].includes(error.response.status))
          throw new Error("El correo o la contraseña no son correctos.");
        throw new Error("No se pudo iniciar sesión. Intentá nuevamente.");
      });

    return data.access_token;
  },
);

export const register = createAsyncThunk("auth/register", async (form) => {
  const { firstname, lastname, email, password } = form;
  const { data } = await axios
    .post(`${API_URL}/api/v1/auth/register`, {
      firstname: firstname.trim(),
      lastname: lastname.trim(),
      email: email.trim(),
      password,
    })
    .catch((error) => {
      if (!error.response) throw new Error("No se pudo conectar con la API.");
      if ([400, 409].includes(error.response.status))
        throw new Error(
          "No se pudo crear la cuenta con esos datos. Verificá el correo.",
        );
      throw new Error("No se pudo crear la cuenta. Intentá nuevamente.");
    });

  return data.access_token;
});

const authSlice = createSlice({
  name: "auth",
  initialState: { user: getUser(), loading: false, error: null },
  reducers: {
    clearUser(state) {
      state.user = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state) => {
        // La carga termina cuando responde /me.
        state.loading = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state) => {
        // La carga termina cuando responde /me.
        state.loading = true;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearUser } = authSlice.actions;
export default authSlice.reducer;
