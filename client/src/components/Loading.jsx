import React from "react";

const Loading = () => {
  return (
    <div className="flex justify-center items-center space-x-2">
      <div className="w-6 h-6 border-4 border-t-4 border-gray-200 rounded-full animate-spin border-t-blue-500"></div>
      <span className="text-gray-500">Loading...</span>
    </div>
  );
};

export default Loading;
