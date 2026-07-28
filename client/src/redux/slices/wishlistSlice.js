import { createSlice } from '@reduxjs/toolkit';

const localWishlist = localStorage.getItem('shopsphere_wishlist')
  ? JSON.parse(localStorage.getItem('shopsphere_wishlist'))
  : [];

const initialState = {
  items: localWishlist,
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {
      const product = action.payload;
      const index = state.items.findIndex((item) => item._id === product._id);
      if (index > -1) {
        state.items.splice(index, 1);
      } else {
        state.items.push(product);
      }
      localStorage.setItem('shopsphere_wishlist', JSON.stringify(state.items));
    },
    clearWishlist: (state) => {
      state.items = [];
      localStorage.removeItem('shopsphere_wishlist');
    }
  }
});

export const { toggleWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
