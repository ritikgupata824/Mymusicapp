import React, { useContext, useEffect, useState } from "react";
import { songsData } from "../Songs";
import {
  BiSolidSkipPreviousCircle,
  BiSolidSkipNextCircle,
} from "react-icons/bi";
import { FaPlay, FaPause } from "react-icons/fa6";
import musicImg from "../assets/musicanim.webp";
import { DataContext } from "../context/UserContext";
import Card from "../Components/Card";
import { MdKeyboardArrowDown } from "react-icons/md";
import Player from "../Components/Player";

function Home() {
  const { audioRef, index, playSong, pauseSong, nextSong, prevSong } =
    useContext(DataContext);

  const [range, setRange] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  let [arrow,setArrow]=useState(false)

  const currentSong = songsData[index];

  // ✅ Update progress bar in real-time
  useEffect(() => {
    const updateProgress = () => {
      if (audioRef.current && audioRef.current.duration) {
        const progressPercentage =
          (audioRef.current.currentTime / audioRef.current.duration) * 100;
        setRange(progressPercentage);
      }
    };

    const audio = audioRef.current;
    if (audio) {
      audio.addEventListener("timeupdate", updateProgress);
    }

    return () => {
      if (audio) audio.removeEventListener("timeupdate", updateProgress);
    };
  }, [audioRef]);

  // ✅ Handle seek
  function handleRange(e) {
    const newRange = e.target.value;
    setRange(newRange);
    const duration = audioRef.current.duration;
    audioRef.current.currentTime = (duration * newRange) / 100;
  }

  // ✅ Handle play/pause toggle
  const handlePlayPause = () => {
    if (audioRef.current.paused) {
      playSong();
      setIsPlaying(true);
    } else {
      pauseSong();
      setIsPlaying(false);
    }
  };

  // ✅ Auto move to next song when current ends
  useEffect(() => {
    const handleEnd = () => {
      nextSong();
      setIsPlaying(true);
      setRange(0);
    };

    const audio = audioRef.current;
    if (audio) {
      audio.addEventListener("ended", handleEnd);
    }

    return () => {
      if (audio) audio.removeEventListener("ended", handleEnd);
    };
  }, [audioRef, nextSong]);

  return (
    <div className="w-full h-screen bg-black flex flex-col md:flex-row relative overflow-hidden">
    <MdKeyboardArrowDown className="absolute text-white top-6 left-[10%] 
    text-[30px] md:hidden" onClick={()=>setArrow(prev=>!prev)}/>

    {!arrow?<>   <div className="w-full md:w-1/2 h-full flex flex-col justify-center items-center gap-6">
        <h1 className="text-white font-semibold text-2xl">Now Playing</h1>

        {/* Song Image */}
        <div className="w-64 h-64 rounded-md overflow-hidden relative">
          <img
            src={currentSong.image}
            alt={currentSong.name}
            className="w-full h-full object-cover"
          />

          {/* Animation only when song is playing */}
          {isPlaying && (
            <div className="absolute inset-0 bg-black/50 flex justify-center items-center">
              <img
                src={musicImg}
                alt="music animation"
                className="w-1/2 animate-spin-slow"
              />
            </div>
          )}
        </div>

        {/* Song Info */}
        <div className="text-center">
          <h2 className="text-white text-xl font-bold">{currentSong.name}</h2>
          <p className="text-gray-400">{currentSong.singer}</p>
        </div>

        {/* Progress Bar */}
        <input
          type="range"
          min="0"
          max="100"
          step="0.1"
          value={range}
          onChange={handleRange}
          className="w-1/2 h-2 rounded-lg bg-gray-600 appearance-none cursor-pointer"
        />

        {/* Controls */}
        <div className="flex justify-center items-center gap-5 text-white">
          <BiSolidSkipPreviousCircle
            onClick={prevSong}
            className="w-8 h-8 cursor-pointer hover:text-gray-400 transition"
          />
          <button
            onClick={handlePlayPause}
            className="w-14 h-14 rounded-full bg-white text-black flex justify-center items-center hover:bg-gray-400 transition"
          >
            {isPlaying ? (
              <FaPause className="w-5 h-5" />
            ) : (
              <FaPlay className="w-5 h-5" />
            )}
          </button>
          <BiSolidSkipNextCircle
            onClick={nextSong}
            className="w-8 h-8 cursor-pointer hover:text-gray-400 transition"
          />
        </div>
      </div>

      Right Section
      <div className="w-full md:w-1/2 hidden md:flex flex-col gap-5 pt-[120px] overflow-auto pb-5">
        {songsData.map((song, idx) => (
          <Card
            key={idx} // ✅ unique key added
            name={song.name}
            image={song.image} // ✅ corrected from song={song.image}
            singer={song.singer}
            songIndex={idx}
          />
        ))}
      </div></>: 
      <div className="w-full md:w-1/2  flex flex-col relative items-center gap-5
       mt-[70px] overflow-auto pb-[120px] h-[70%]">
        <Player/>
        
        {songsData.map((song, idx) => (
          <Card
            key={idx} // ✅ unique key added
            name={song.name}
            image={song.image} // ✅ corrected from song={song.image}
            singer={song.singer}
            songIndex={idx}
          />
        ))}
      </div>}
      {/* Left Section */}
   
    </div>
  );
}

export default Home;
