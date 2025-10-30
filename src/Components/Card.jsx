import React, { useContext, useMemo } from "react";
import { MdOutlinePlaylistAdd, MdOutlinePlaylistRemove } from "react-icons/md";
import { IoMdHeartEmpty, IoMdHeart } from "react-icons/io";
import { DataContext } from "../context/UserContext";
import { useDispatch, useSelector } from "react-redux";
import { addSong, removeSong } from "../redux/PlaylistSlice";
import { addLiked, removeLiked } from "../redux/LikedSlice";

function Card({ name, image, singer, songIndex }) {
  const { playSong, setIndex } = useContext(DataContext);
  const dispatch = useDispatch();

  // ✅ Memoized selectors to avoid rerenders
  const playlist = useSelector((state) => state.playlist || []);
  const liked = useSelector((state) => state.liked || []);

  const songExists = useMemo(
    () => playlist.some((song) => song.songIndex === songIndex),
    [playlist, songIndex]
  );

  const likedExists = useMemo(
    () => liked.some((song) => song.songIndex === songIndex),
    [liked, songIndex]
  );

  const handlePlaylistToggle = (e) => {
    e.stopPropagation();
    if (songExists) {
      dispatch(removeSong(songIndex));
    } else {
      dispatch(addSong({ name, image, singer, songIndex }));
    }
  };

  const handleLikedToggle = (e) => {
    e.stopPropagation();
    if (likedExists) {
      dispatch(removeLiked(songIndex));
    } else {
      dispatch(addLiked({ name, image, singer, songIndex }));
    }
  };

  return (
    <div
      onClick={() => {
        setIndex(songIndex);
        playSong();
      }}
      className="w-full md:w-[90%] flex justify-between items-center
      bg-gray-800 hover:bg-gray-700 transition-all p-4 md:p-5 rounded-2xl shadow-md cursor-pointer"
    >
      {/* Left: Image + Song Info */}
      <div className="flex items-center gap-4 md:gap-6 w-[75%]">
        <img
          src={image}
          alt={name}
          className="w-[70px] h-[70px] md:w-[100px] md:h-[100px] rounded-xl object-cover shadow-lg flex-shrink-0"
        />
        <div className="flex flex-col justify-center truncate">
          <div className="text-white text-[16px] md:text-[20px] font-semibold truncate">
            {name}
          </div>
          <div className="text-gray-400 text-[14px] md:text-[16px] truncate">
            {singer}
          </div>
        </div>
      </div>

      {/* Right: Playlist / Like Icons */}
      <div className="flex items-center gap-4 md:gap-6 text-white text-[22px] md:text-[26px] flex-shrink-0">
        <div onClick={handlePlaylistToggle}>
          {songExists ? (
            <MdOutlinePlaylistRemove className="hover:text-blue-400 transition" />
          ) : (
            <MdOutlinePlaylistAdd className="hover:text-blue-400 transition" />
          )}
        </div>

        <div onClick={handleLikedToggle}>
          {likedExists ? (
            <IoMdHeart className="text-red-500 transition" />
          ) : (
            <IoMdHeartEmpty className="hover:text-red-400 transition" />
          )}
        </div>
      </div>
    </div>
  );
}

export default Card;
