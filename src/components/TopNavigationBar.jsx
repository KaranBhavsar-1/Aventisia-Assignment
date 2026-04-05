import { Bell, Search, ChevronDown, Grid } from "lucide-react";

import logo from "../assets/images/Logo.png";

export default function TopNavigationBar() {
  return (
    <nav
      className="w-full px-2 py-2 
    bg-gradient-to-r from-[#1E1B4B] via-[#4F46E5] to-[#1E1B4B] 
    flex items-center justify-between rounded-md"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-md">
          <img
            src={logo}
            alt="App logo here"
            className="w-full h-full object-contain"
          />
        </div>
        <h1 className="text-white text-xl font-semibold">Worcspace</h1>
        <button className="flex items-center gap-1 bg-black/30 text-white px-3 py-1 rounded-2xl text-sm">
          wrocspace 1
          <ChevronDown size={16} />
        </button>
      </div>
      <div
        className="hidden md:flex items-center 
                   bg-white/10 backdrop-blur-md 
                   rounded-md px-3 py-1.5 w-[25%]"
      >
        <Search className="text-white/80 mr-2" size={16} />
        <input
          type="text"
          placeholder="Search..."
          className="flex-1 outline-none text-sm bg-transparent placeholder-white/70 text-white"
        />
        <Grid className="text-white/80 ml-2" size={16} />
      </div>
      <div className="flex items-center gap-2">
        <Bell size={14} className="text-white cursor-pointer" />
        <div className="w-8 h-8 rounded-full bg-[#5348d9ff] flex items-center justify-center text-white text-sm font-semibold">
          GK
        </div>
      </div>
    </nav>
  );
}
