import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../services/api';

const userFromStorage = localStorage.getItem('shopsphere_user')
  ? JSON.parse(localStorage.getItem('shopsphere_user'))
  : null;

const tokenFromStorage = localStorage.getItem('shopsphere_token') || null;

const initialState = {
  user: userFromStorage,
  token: tokenFromStorage,
  isAuthenticated: !!tokenFromStorage,
  loading: false,
  error: null,
};

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await API.post('/auth/login', credentials);
      const { token, ...userData } = response.data.data;
      localStorage.setItem('shopsphere_token', token);
      localStorage.setItem('shopsphere_user', JSON.stringify(userData));
      return { token, user: userData };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Login failed. Please check credentials or backend connection.');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await API.post('/auth/register', userData);
      const { token, ...user } = response.data.data;
      localStorage.setItem('shopsphere_token', token);
      localStorage.setItem('shopsphere_user', JSON.stringify(user));
      return { token, user };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      localStorage.removeItem('shopsphere_token');
      localStorage.removeItem('shopsphere_user');
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem('shopsphere_user', JSON.stringify(state.user));
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { logout, updateUser, clearError } = authSlice.actions;
export default authSlice.reducer;
