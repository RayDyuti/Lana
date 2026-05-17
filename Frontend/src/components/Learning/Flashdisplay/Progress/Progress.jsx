import React from "react";

const ProgressBar = ({ progress }) => {
  return (
    <div className="w-full h-4 bg-gray-800 rounded-full">
      <div
        className="h-4 bg-gray-500 rounded-full transition-all"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
