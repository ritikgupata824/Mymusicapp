import { createSlice } from "@reduxjs/toolkit";

const likedSlice = createSlice({
  name: "liked",
  initialState: [],
  reducers: {
    addLiked: (state, action) => {
      state.push(action.payload);
    },
    removeLiked: (state, action) => {
      return state.filter((song) => song.songIndex !== action.payload);
    },
  },
});

export const { addLiked, removeLiked } = likedSlice.actions;
export default likedSlice.reducer;
