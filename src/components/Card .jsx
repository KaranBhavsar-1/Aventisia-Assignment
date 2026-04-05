import React from "react";
import { FiMoreVertical } from "react-icons/fi";

const Card = ({ title, description, date }) => {
  return (
    <div className="border rounded-lg p-2 shadow-sm bg-white flex flex-col h-48">
      {/* Top content */}
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold">{title}</h3>
          <FiMoreVertical className="text-gray-400 cursor-pointer" />
        </div>

        <p className="text-gray-600 text-sm">{description}</p>
      </div>

      {/* Bottom content */}
      <div className="mt-auto">
        <hr className="border-gray-200 my-2" />
        <div className="text-gray-400 text-xs">
          Created on: <span className="font-semibold text-black">{date}</span>
        </div>
      </div>
    </div>
  );
};

export default Card;