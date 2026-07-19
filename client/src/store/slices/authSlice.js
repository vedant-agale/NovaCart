import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../services/api';
import toast from 'react-hot-toast';

export const registerUser = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
    try {
      const response = await API.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      // Backend ke alag-alag error structures ko handle karne ke liye
      const errMessage = error.response?.data?.message || error.response?.data?.error || 'Registration failed';
      return rejectWithValue(errMessage);
    }
});

export const loginUser = createAsyncThunk('auth/login', async (userData, { rejectWithValue }) => {
    try {
      const response = await API.post('/auth/login', userData);
      return response.data;
    } catch (error) {
      const errMessage = error.response?.data?.message || error.response?.data?.error || 'Login failed';
      return rejectWithValue(errMessage);
    }
});

const initialState = {
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      state.user = null;
      state.token = null;
      toast.success('Logged out successfully');
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.fulfilled, (state, action) => {
  state.isLoading = false;

  const userData = action.payload.data;

  state.token = userData.token;
  state.user = userData;

  localStorage.setItem("token", userData.token);
  localStorage.setItem("user", JSON.stringify(userData));

  toast.success(action.payload.message);
})
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        toast.error(action.payload);
      })
      // Login
      .addCase(loginUser.pending, (state) => { state.isLoading = true; state.error = null; })
     .addCase(loginUser.fulfilled, (state, action) => {
  state.isLoading = false;

  const userData = action.payload.data;

  state.token = userData.token;
  state.user = userData;

  localStorage.setItem("token", userData.token);
  localStorage.setItem("user", JSON.stringify(userData));

  toast.success("Welcome back!");
})
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        toast.error(action.payload);
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;