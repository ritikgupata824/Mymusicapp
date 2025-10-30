import React, { useContext } from "react";
import { songsData } from "../Songs";
import { DataContext } from "../context/UserContext";
import { FaPlay, FaPause } from "react-icons/fa6";

function Player() {
  const { isPlaying, playSong, pauseSong, index, nextSong, prevSong } =
    useContext(DataContext);

  const currentSong = songsData[index];

  // ✅ Toggle Play/Pause
  const handlePlayPause = () => {
    if (isPlaying) pauseSong();
    else playSong();
  };

  return (
    <div
      className="w-full md:w-[60%] h-[120px] bg-white fixed bottom-[55px] md:bottom-0 
      rounded-t-[30px] shadow-lg flex items-center justify-between px-6 md:p-[20px]"
    >
      {/* 🎵 Song Info */}
      <div className="flex items-center gap-4">
        <img
          src={currentSong.image}
          alt={currentSong.name}
          className={`w-[70px] h-[70px] rounded-full border-4 border-gray-300 object-cover ${
            isPlaying ? "animate-spin-slow" : ""
          }`}
        />
        <div>
          <h3 className="text-black text-[1.1em] font-semibold">
            {currentSong.name}
          </h3>
          <p className="text-gray-700 text-[0.9em]">{currentSong.singer}</p>
        </div>
      </div>

      {/* ▶️ Controls */}
      <div className="flex items-center gap-5">
        <button
          onClick={prevSong}
          className="text-black text-[1.5em] hover:text-gray-600"
        >
          ⏮️
        </button>

        <button
          onClick={handlePlayPause}
          className="w-12 h-12 rounded-full bg-black text-white flex justify-center items-center hover:bg-gray-800 transition"
        >
          {isPlaying ? (
            <FaPause className="w-5 h-5" />
          ) : (
            <FaPlay className="w-5 h-5" />
          )}
        </button>

        <button
          onClick={nextSong}
          className="text-black text-[1.5em] hover:text-gray-600"
        >
          ⏭️
        </button>
      </div>
    </div>
  );
}

export default Player;
