import React, { useEffect, useState, useContext } from "react";
import Player from "../Components/Player";
import { FaSearchengin } from "react-icons/fa6";
import { songsData } from "../Songs";
import Card from "../Components/Card";
import { DataContext } from "../context/UserContext";

function Search() {
  const { setIndex, playSong } = useContext(DataContext);
  const [input, setInput] = useState("");
  const [newList, setNewList] = useState([]);

  useEffect(() => {
    const searchTerm = input.toLowerCase().trim();
    if (searchTerm === "") {
      setNewList([]);
    } else {
      const filtered = songsData.filter(
        (song) =>
          song.name.toLowerCase().includes(searchTerm) ||
          song.singer.toLowerCase().includes(searchTerm)
      );
      setNewList(filtered);
    }
  }, [input]);

  return (
    <div className="bg-black w-full min-h-screen flex flex-col items-center gap-6 pt-[100px] px-4 md:px-0">
      <Player />

      {/* Search Input */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="w-full max-w-[600px] h-[60px] md:h-[70px] bg-gray-800 flex items-center gap-4 px-5 rounded-2xl shadow-lg border border-gray-700"
      >
        <FaSearchengin className="text-gray-300 text-[22px] md:text-[24px]" />
        <input
          type="text"
          className="w-full h-full bg-gray-800 text-white placeholder-gray-400 text-[16px] md:text-[18px] outline-none border-none"
          placeholder="Search your favorite songs..."
          onChange={(e) => setInput(e.target.value)}
          value={input}
        />
      </form>

      {/* Search Results */}
      <div className="w-full max-w-[600px] flex flex-col gap-4 pb-20">
        {input === "" ? (
          <p className="text-gray-400 text-center mt-10 text-lg">
            Type a song or singer name to search 🎶
          </p>
        ) : newList.length > 0 ? (
          newList.map((song, idx) => (
            <Card
              key={idx}
              name={song.name}
              image={song.image}
              singer={song.singer}
              songIndex={songsData.indexOf(song)}
            />
          ))
        ) : (
          <p className="text-gray-500 text-center mt-10 text-lg">
            No songs found ❌
          </p>
        )}
      </div>
    </div>
  );
}

export default Search;
