import { createSlice } from '@reduxjs/toolkit';

const localCart = localStorage.getItem('shopsphere_cart')
  ? JSON.parse(localStorage.getItem('shopsphere_cart'))
  : [];

const initialState = {
  items: localCart,
  coupon: null,
  discountAmount: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item.product._id === product._id
      );

      if (existingIndex > -1) {
        state.items[existingIndex].quantity += quantity;
      } else {
        state.items.push({ product, quantity });
      }

      localStorage.setItem('shopsphere_cart', JSON.stringify(state.items));
    },
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload;
      const item = state.items.find((i) => i.product._id === productId);
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter((i) => i.product._id !== productId);
        } else {
          item.quantity = quantity;
        }
      }
      localStorage.setItem('shopsphere_cart', JSON.stringify(state.items));
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.product._id !== action.payload);
      localStorage.setItem('shopsphere_cart', JSON.stringify(state.items));
    },
    applyCoupon: (state, action) => {
      state.coupon = action.payload.coupon;
      state.discountAmount = action.payload.calculatedDiscount;
    },
    removeCoupon: (state) => {
      state.coupon = null;
      state.discountAmount = 0;
    },
    clearCart: (state) => {
      state.items = [];
      state.coupon = null;
      state.discountAmount = 0;
      localStorage.removeItem('shopsphere_cart');
    }
  }
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  applyCoupon,
  removeCoupon,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
