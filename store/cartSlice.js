import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    hydrateCart: (state, action) => {
      state.items = Array.isArray(action.payload) ? action.payload : [];
    },
    addToCart: (state, action) => {
      const item = action.payload;
      const existingItem = state.items.find((i) => i.id === item.id);
      if (existingItem) {
        existingItem.qty += 1;
      } else {
        state.items.push({
          id: item.id,
          title: item.title,
          price: item.price,
          thumbnail: item.thumbnail,
          qty: 1,
        });
      }
    },

    updateQty: (state, action) => {
      const { id, delta } = action.payload;
      const existing = state.items.find((i) => i.id === id);
      if (!existing) return;

      existing.qty += delta;

      if (existing.qty <= 0) {
        state.items = state.items.filter((i) => i.id !== id);
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    cleanCart: (state) => {
      state.items = [];
    },
  },
});

export const { hydrateCart, addToCart, updateQty, removeFromCart, cleanCart } =
  cartSlice.actions;

export default cartSlice.reducer;
