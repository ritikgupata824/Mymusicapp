import { configureStore } from "@reduxjs/toolkit";
import playlistReducer from "./PlaylistSlice";
import likedReducer from "./LikedSlice";

export const store = configureStore({
  reducer: {
    playlist: playlistReducer, // ✅ lowercase name
    liked: likedReducer,       // ✅ lowercase name
  },
});
