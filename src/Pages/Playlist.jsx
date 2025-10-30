import React from 'react';
import Player from '../Components/Player';
import { useSelector } from 'react-redux';
import Card from '../Components/Card';

function Playlist() {
  const songs = useSelector((state) => state.playlist || []); // ✅ fallback array

  return (
    <div className="w-full h-screen flex flex-col items-center bg-black pt-5 md:pt-[100px] gap-6">
      <Player />
      <h1 className="text-white font-semibold text-[20px]">Playlist 🎶</h1>

      <div className="w-full md:w-[90%] flex flex-col items-center gap-5 overflow-y-auto px-4 py-2">
        {songs.length > 0 ? (
          songs.map((song) => (
            <Card
              key={song.songIndex}
              name={song.name}
              image={song.image}
              singer={song.singer}
              songIndex={song.songIndex}
            />
          ))
        ) : (
          <p className="text-gray-400 text-lg mt-10">
            No songs in your playlist ❌
          </p>
        )}
      </div>
    </div>
  );
}

export default Playlist;
