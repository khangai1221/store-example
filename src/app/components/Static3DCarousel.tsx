import React from "react";

interface Static3DCarouselProps {
  images: string[];
  width?: number;
  height?: number;
  radius?: number;
}

export const Static3DCarousel: React.FC<Static3DCarouselProps> = ({
  images,
  width = 300,
  height = 200,
  radius = 400,
}) => {
  const angleStep = 360 / images.length;

  return (
    <div
      style={{
        background: "black",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: `${width}px`,
          height: `${height}px`,
          perspective: "1000px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            position: "relative",
            transformStyle: "preserve-3d",
          }}
        >
          {images.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Carousel image ${index + 1}`}
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "15px",
                boxShadow: "0 0 20px red",
                transform: `rotateY(${angleStep * index}deg) translateZ(${radius}px)`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Static3DCarousel;
