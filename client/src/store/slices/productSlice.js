import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../services/api';

// Fetch all products from backend
export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await API.get('/products/getAllProducts');
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch products'
      );
    }
  }
);

const initialState = {
  items: [],
  isLoading: false,
  error: null,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearProductErrors: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;

        // DEBUG: Check what is coming
        console.log("Raw Payload:", action.payload);

        // Logic:
        // 1. Agar direct Array hai
        // 2. Agar { products: [...] } hai
        // 3. Agar { data: [...] } hai
        const data = action.payload;

        if (Array.isArray(data)) {
          state.items = data;
        } else if (data && data.products && Array.isArray(data.products)) {
          state.items = data.products;
        } else if (data && data.data && Array.isArray(data.data)) {
          state.items = data.data;
        } else {
          // Agar kuch samajh nahi aa raha, toh shayad ye object hi product hai?
          // Isko array mein wrap kar do taki map() kaam kare
          state.items = data ? [data] : [];
        }
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearProductErrors } = productSlice.actions;
export default productSlice.reducer;