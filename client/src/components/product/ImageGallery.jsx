import React, { useState } from 'react';
import { getImageUrl } from '../../utils/formatters';

const ImageGallery = ({ images = [] }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0, show: false });

  const rawImages = images.length > 0
    ? images
    : ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'];

  const displayImages = rawImages.map((img) => getImageUrl(img));

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y, show: true });
  };

  const handleMouseLeave = () => {
    setZoomPos({ x: 0, y: 0, show: false });
  };

  return (
    <div className="flex flex-col gap-4">
      
      {/* Main Image Display with Hover Lens Zoom */}
      <div
        className="relative aspect-square w-full rounded-3xl bg-slate-100 dark:bg-slate-800 overflow-hidden border border-slate-200 dark:border-slate-800 cursor-crosshair group"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <img
          src={displayImages[selectedImage]}
          alt="Product detail main preview"
          className="w-full h-full object-cover transition-opacity duration-200"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800';
          }}
        />

        {/* Hover Magnifying Lens Box */}
        {zoomPos.show && (
          <div
            className="absolute pointer-events-none border-2 border-brand-500 bg-white/20 shadow-2xl rounded-xl z-20 hidden md:block"
            style={{
              width: '180px',
              height: '180px',
              left: `calc(${zoomPos.x}% - 90px)`,
              top: `calc(${zoomPos.y}% - 90px)`,
              backgroundImage: `url(${displayImages[selectedImage]})`,
              backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
              backgroundSize: '250%'
            }}
          />
        )}
      </div>

      {/* Thumbnails Row */}
      {displayImages.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {displayImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(idx)}
              className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                selectedImage === idx
                  ? 'border-brand-600 scale-95 shadow-md'
                  : 'border-slate-200 dark:border-slate-800 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300';
                }}
              />
            </button>
          ))}
        </div>
      )}

    </div>
  );
};

export default ImageGallery;
