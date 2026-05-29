import { createSlice } from "@reduxjs/toolkit";

type Item = {
  id: number;
  name: string;
  price: number;
  img: string;
  quantity: number;
};

type CartState = {
  items: Item[];
  totalQuantity: number;
};

const CART_EXPIRY_TIME = 15 * 60 * 1000;

const loadCartFromStorage = (): CartState => {
  const savedCart = localStorage.getItem("cart");
  const savedTime = localStorage.getItem("cartTime");

  if (savedCart && savedTime) {
    const currentTime = Date.now();

    if (currentTime - Number(savedTime) < CART_EXPIRY_TIME) {
      return JSON.parse(savedCart);
    } else {
      localStorage.removeItem("cart");
      localStorage.removeItem("cartTime");
    }
  }

  return {
    items: [],
    totalQuantity: 0,
  };
};

const saveCartToStorage = (state: CartState) => {
  localStorage.setItem("cart", JSON.stringify(state));
  localStorage.setItem("cartTime", Date.now().toString());
};

const initialState: CartState = loadCartFromStorage();

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {

    addItemToCart: (state, action) => {

      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
        });

        state.totalQuantity += 1;
      }

      saveCartToStorage(state);
    },

    removeItemFromCart: (state, action) => {

      const item = state.items.find(
        (i) => i.id === action.payload
      );

      if (!item) return;

      state.items = state.items.filter(
        (i) => i.id !== action.payload
      );

      state.totalQuantity -= 1;

      saveCartToStorage(state);
    },

    increaseQuantity: (state, action) => {

      const item = state.items.find(
        (i) => i.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }

      saveCartToStorage(state);
    },

    decreaseQuantity: (state, action) => {

      const item = state.items.find(
        (i) => i.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }

      else if (item && item.quantity === 1) {

        state.items = state.items.filter(
          (i) => i.id !== action.payload
        );

        state.totalQuantity -= 1;
      }

      saveCartToStorage(state);
    },

    clearCart: (state) => {

      state.items = [];
      state.totalQuantity = 0;

      localStorage.removeItem("cart");
      localStorage.removeItem("cartTime");
    },
  },
});

export const {
  addItemToCart,
  removeItemFromCart,
  clearCart,
  increaseQuantity,
  decreaseQuantity
} = cartSlice.actions;

export default cartSlice.reducer;