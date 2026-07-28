import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: []
};

const compareSlice = createSlice({
  name: 'compare',
  initialState,
  reducers: {
    toggleCompare: (state, action) => {
      const product = action.payload;
      const index = state.items.findIndex((p) => p._id === product._id);
      if (index > -1) {
        state.items.splice(index, 1);
      } else {
        if (state.items.length < 4) {
          state.items.push(product);
        }
      }
    },
    clearCompare: (state) => {
      state.items = [];
    }
  }
});

export const { toggleCompare, clearCompare } = compareSlice.actions;
export default compareSlice.reducer;
