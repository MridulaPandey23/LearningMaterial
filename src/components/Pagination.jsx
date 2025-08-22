import React from "react";

const Pagination = ({ slides, currentSlide, setCurrentSlide }) => {
  return (
    <div className="flex gap-2 mt-6">
      {slides.map((_, index) => (
        <div
          key={index}
          onClick={() => setCurrentSlide(index)}
          className={`w-2 h-2 rounded-full cursor-pointer transition-all ${
            index === currentSlide ? "bg-pink-500 scale-110" : "bg-gray-300 hover:bg-gray-400"
          }`}
        ></div>
      ))}
    </div>
  );
};

export default Pagination;
