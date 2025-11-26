import React, { useState, useEffect } from "react";

const ImageSlider = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToSlide = (index) => setCurrentIndex(index);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  if (!images || images.length === 0) {
    return <div>No images available</div>;
  }

  return (
    <div className="w-full h-full relative flex flex-col justify-center">
      <div className="relative w-full h-full overflow-hidden rounded-lg">
        <img
          src={images[currentIndex]}
          alt="slider"
          className="w-full h-full object-cover transition-opacity duration-500"
        />
      </div>

      <div className="w-full flex justify-center gap-2 mt-4">
        {images.map((_, index) => (
          <span
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-3 w-3 rounded-full cursor-pointer transition-all
            ${currentIndex === index ? "bg-red-500" : "bg-red-200"}
          `}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
