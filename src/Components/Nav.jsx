import React from "react";
import { MdHome } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";
import { BiSolidPlaylist } from "react-icons/bi";
import { IoIosHeart } from "react-icons/io";
import { Link } from "react-router-dom";

function Nav() {
  return (
    <div
      className="w-full h-[80px] bg-black fixed bottom-0 md:top-0 text-white 
    flex justify-around md:justify-center items-center gap-[50px] p-[20px] z-30 rounded-t-[30px]"
    >
      <Link to={"/"}>
        <MdHome className="w-[26px] h-[26px]" />
      </Link>

      <Link to={"/search"}>
        <IoMdSearch className="w-[26px] h-[26px]" />
      </Link>

      <Link to={"/playlist"}>
        <BiSolidPlaylist className="w-[30px] h-[26px]" />
      </Link>

      <Link to={"liked"}>
        <IoIosHeart className="w-[26px] h-[26px]" />
      </Link>
    </div>
  );
}

export default Nav;
