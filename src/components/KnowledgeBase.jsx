import { useState } from "react";
import { Search } from "lucide-react";
import Card from "./Card ";
import { cardsData } from "../data/cardsData";
import CreateNewSidebar from "./CreateNewSidebar";
import { ChevronDown } from "lucide-react";

export default function KnowledgeBase() {
  const [selected, setSelected] = useState("Knowledge Base");
  const [isCreateNewOpen, setIsCreateNewOpen] = useState(false);

  return (
    <div className="relative flex-1 pt-4 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">{selected}</h1>

        <div className="flex items-center ml-auto gap-3">
          <div className="hidden md:flex items-center bg-white rounded-md border px-3 py-2 w-[250px]">
            <Search className="text-gray-500 mr-2" size={16} />
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 outline-none text-sm bg-transparent placeholder-gray-400 text-gray-700"
            />
          </div>

          <button
            className="bg-[#5348d9ff] text-white px-3 py-1 rounded-md flex items-center gap-1"
            onClick={() => setIsCreateNewOpen(true)}
          >
            <span className="text-lg font-bold">+</span>
            <span className="text-sm">Create New</span>
          </button>
        </div>
      </div>

      {!isCreateNewOpen ? (
        <div className="">
          <div className="grid grid-cols-3 gap-4 border p-2 rounded">
            {cardsData.map((card, index) => (
              <Card key={index} {...card} />
            ))}
          </div>
          <div className="fixed bottom-4 left-64 right-0 flex items-center justify-between px-6 py-2">
            <p className="text-sm font-bold">{cardsData.length} rows</p>

            <div className="flex items-center gap-3">
              <p className="text-sm font-bold">rows per page</p>

              <button className="flex items-center border hover:bg-gray-300 text-gray-800 px-2 py-1 rounded text-xs gap-1">
                10 <ChevronDown size={14} />
              </button>

              <p className="text-sm font-bold">page 1 of 1</p>

              <button className="border hover:bg-gray-300 text-gray-800 p-1 rounded text-xs">
                &lt;&lt;
              </button>
              <button className="border hover:bg-gray-300 text-gray-800 p-1 rounded text-xs">
                &lt;
              </button>
              <button className="border hover:bg-gray-300 text-gray-800 p-1 rounded text-xs">
                &gt;
              </button>
              <button className="border hover:bg-gray-300 text-gray-800 p-1 rounded text-xs">
                &gt;&gt;
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex flex-col items-center justify-center h-full text-gray-500 text-lg font-semibold  rounded p-6 gap-4">
            <img
              src="src\assets\images\empty.png"
              alt="No data"
              className="w-24 h-24 object-contain"
            />
            <span>No Knowledge Base data </span>
          </div>
          <div className="fixed bottom-4 left-64 right-0 flex items-center justify-between px-6 py-2">
            <p className="text-sm font-bold">00 rows(s)</p>

            <div className="flex items-center gap-3">
              <p className="text-sm font-bold">rows per page</p>

              <button className="flex items-center border hover:bg-gray-300 text-gray-800 px-2 py-1 rounded text-xs gap-1">
                10 <ChevronDown size={14} />
              </button>

              <p className="text-sm font-bold">page 1 of 1</p>

              <button className="border hover:bg-gray-300 text-gray-800 p-1 rounded text-xs">
                &lt;&lt;
              </button>
              <button className="border hover:bg-gray-300 text-gray-800 p-1 rounded text-xs">
                &lt;
              </button>
              <button className="border hover:bg-gray-300 text-gray-800 p-1 rounded text-xs">
                &gt;
              </button>
              <button className="border hover:bg-gray-300 text-gray-800 p-1 rounded text-xs">
                &gt;&gt;
              </button>
            </div>
          </div>
        </div>
      )}

      {isCreateNewOpen && (
        <>
          <div
            onClick={() => setIsCreateNewOpen(false)}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
          ></div>

          <CreateNewSidebar onClose={() => setIsCreateNewOpen(false)} />
        </>
      )}
    </div>
  );
}
