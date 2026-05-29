import {createAsyncThunk, createSlice,}from "@reduxjs/toolkit";

export type Item = {
  id: number;
  name: string;
  price: number;
  img: string;
};

type ProductsState = {
  products: Item[];
  loading: boolean;
  error: string | null | undefined;
};

const initialState: ProductsState = {
  products: [],
  loading: false,
  error: null,
};

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",

  async () => {
    const api = await fetch("/api/homeItems");

    if (!api.ok) {
      throw new Error("API is not working");
    }

    const res = await api.json();
    return res.products as Item[];
  }
);

export const addProduct = createAsyncThunk(
  "products/addProduct",
  async (newProduct: Omit<Item, "id">) => {
    const api = await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newProduct),
    });
    if (!api.ok) {
      throw new Error("Failed to add product");
    }
    const res = await api.json();
    return res.product;
  }
);

export const updateProduct = createAsyncThunk(
  "products/updateProduct",

  async ({id,updatedData,
  }: {id: number;updatedData: Partial<Item>;
  }) => {
    const api = await fetch(`/api/products/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });
    if (!api.ok) {
      throw new Error("Failed to update product");
    }
    const res = await api.json();
    return res.product;
  }
);

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id: number) => {
    const api = await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });
    if (!api.ok) {
      throw new Error("Failed to delete product");
    }
    return id;
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.products.push(action.payload);
      })

      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.products.findIndex(
          (p) => p.id === action.payload.id
        );

        if (index !== -1) {
          state.products[index] = action.payload;
        }
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter(
          (p) => p.id !== action.payload
        );
      });
  },
});

export default productsSlice.reducer;