/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState, useRef, useEffect } from "react";
import { Download } from "lucide-react";

export default function FrameEditor() {
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(360);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Get uploaded image from landing page on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const imageData = sessionStorage.getItem('uploadedImage');
      if (imageData) {
        setUploadedImage(imageData);
      }
    }
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event: ProgressEvent<FileReader>) => {
        if (event.target && event.target.result) {
          setUploadedImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownloadFrame = () => {
    if (!uploadedImage) {
      alert("Please upload an image first!");
      return;
    }

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const size = 570;
    canvas.width = size;
    canvas.height = size;

    const userImg = new window.Image();
    const frameImg = new window.Image();

    userImg.onload = () => {
      ctx?.save();
      ctx?.translate(size / 2 + pos.x, size / 2 + pos.y);
      ctx?.rotate((rotation * Math.PI) / 180);
      ctx?.scale(zoom / 100, zoom / 100);
      
      const scale = Math.max(size / userImg.width, size / userImg.height);
      const scaledWidth = userImg.width * scale;
      const scaledHeight = userImg.height * scale;
      
      ctx?.drawImage(userImg, -scaledWidth / 2, -scaledHeight / 2, scaledWidth, scaledHeight);
      ctx?.restore();

      frameImg.onload = () => {
        ctx?.drawImage(frameImg, 0, 0, size, size);
        
        canvas.toBlob((blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "gdg-pup-frame.png";
          a.click();
          URL.revokeObjectURL(url);
        });
      };
      frameImg.src = "/DPFrame.png";
    };
    userImg.src = uploadedImage;
  };

  const copyCaption = () => {
    const caption = "🎉 Proud to be part of GDG PUP! Join us in building amazing things with Google technologies. #GDGPUP #GoogleDevelopers #TechCommunity";
    navigator.clipboard.writeText(caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Enhanced 3D Pyramid Grid Background */}
      <div className="absolute inset-0 z-0" style={{ perspective: '1000px' }}>
        {/* Base grid layer with 3D transform */}
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(66, 133, 244, 0.15) 2px, transparent 2px),
              linear-gradient(90deg, rgba(66, 133, 244, 0.15) 2px, transparent 2px)
            `,
            backgroundSize: '60px 60px',
            transform: 'rotateX(60deg) scale(1.5)',
            transformOrigin: 'center center',
            animation: 'gridMove 25s linear infinite'
          }}
        />
        
        {/* Animated color orbs - Google colors */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 30% 40%, rgba(66, 133, 244, 0.2) 0%, transparent 40%),
              radial-gradient(circle at 70% 60%, rgba(234, 67, 53, 0.2) 0%, transparent 40%),
              radial-gradient(circle at 50% 30%, rgba(251, 188, 4, 0.2) 0%, transparent 40%),
              radial-gradient(circle at 60% 70%, rgba(52, 168, 83, 0.2) 0%, transparent 40%)
            `,
            animation: 'colorShift 10s ease-in-out infinite'
          }}
        />
        
        {/* Moving light effect */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
            animation: 'moveLight 8s ease-in-out infinite'
          }}
        />
      </div>

      <style jsx>{`
        @keyframes gridMove {
          0% { transform: rotateX(60deg) scale(1.5) translateY(0); }
          100% { transform: rotateX(60deg) scale(1.5) translateY(-60px); }
        }
        @keyframes colorShift {
          0%, 100% { 
            filter: hue-rotate(0deg) brightness(1);
            transform: scale(1);
          }
          25% { 
            filter: hue-rotate(20deg) brightness(1.2);
            transform: scale(1.1);
          }
          50% { 
            filter: hue-rotate(-20deg) brightness(0.9);
            transform: scale(0.95);
          }
          75% { 
            filter: hue-rotate(15deg) brightness(1.1);
            transform: scale(1.05);
          }
        }
        @keyframes moveLight {
          0%, 100% { 
            background-position: 20% 30%;
          }
          25% { 
            background-position: 80% 40%;
          }
          50% { 
            background-position: 60% 80%;
          }
          75% { 
            background-position: 30% 70%;
          }
        }
      `}</style>

      {/* Header */}
      <header className="flex items-center justify-center pt-4 pb-10 relative z-10">
        <img src="/GDGLOGO.png" alt="GDG Logo" className="w-96 h-auto" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row items-start justify-center gap-10 px-8 pb-12 relative z-10">
        {/* Left Side - Preview */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-[570px] h-[570px] bg-gray-100 rounded-2xl overflow-hidden shadow-2xl">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />

            {/* Uploaded Image */}
            {uploadedImage && (
              <img
                src={uploadedImage}
                alt="Uploaded"
                className="absolute inset-0 w-full h-full object-contain cursor-move select-none"
                draggable={false}
                style={{
                  transform: `translate(${pos.x}px, ${pos.y}px) scale(${zoom / 100}) rotate(${rotation}deg)`,
                  transformOrigin: "center",
                  zIndex: 1,
                }}
                onMouseDown={(e) => {
                  setDragging(true);
                  setDragStart({ x: e.clientX - pos.x, y: e.clientY - pos.y });
                }}
                onMouseMove={(e) => {
                  if (!dragging) return;
                  setPos({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
                }}
                onMouseUp={() => setDragging(false)}
                onMouseLeave={() => setDragging(false)}
              />
            )}

            {/* DP Frame Overlay */}
            <img
              src="/DPFrame.png"
              alt="Frame"
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{
                zIndex: 10,
                objectFit: 'fill'
              }}
            />
          </div>

          {/* Metallic Blue Download Button */}
          <button
            type="button"
            onClick={handleDownloadFrame}
            className="w-[570px] flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white font-medium text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            style={{
              background: "linear-gradient(145deg, #4285F4 0%, #1a73e8 50%, #0d47a1 100%)",
              boxShadow: "0 8px 20px rgba(66, 133, 244, 0.4), inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.2)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <Download size={20} /> Download
          </button>
        </div>

        {/* Right Side - Controls */}
        <div className="flex flex-col gap-6 w-full max-w-[380px]">
          {/* Adjust Image Card */}
          <div 
            className="rounded-3xl shadow-2xl p-6 backdrop-blur-xl"
            style={{
              background: 'rgba(255, 255, 255, 0.7)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
            }}
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Adjust Image
            </h2>

            {/* Zoom */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Zoom: {zoom}%
              </label>
              <input
                type="range"
                min="50"
                max="200"
                value={zoom}
                onChange={(e) => setZoom(parseInt(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #4285F4 0%, #4285F4 ${((zoom - 50) / 150) * 100}%, #EA4335 ${((zoom - 50) / 150) * 100}%, #EA4335 100%)`
                }}
              />
            </div>

            {/* Rotation */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rotation: {rotation}°
              </label>
              <input
                type="range"
                min="0"
                max="360"
                value={rotation}
                onChange={(e) => setRotation(parseInt(e.target.value))}
                className="w-full h-2 bg-blue-500 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <button
              type="button"
              className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition"
              onClick={() => {
                setZoom(100);
                setRotation(360);
                setPos({ x: 0, y: 0 });
              }}
            >
              Reset Position
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition shadow-md"
            >
              Change Image
            </button>
          </div>

          {/* Caption Card */}
          <div 
            className="rounded-3xl shadow-2xl p-6 backdrop-blur-xl"
            style={{
              background: 'rgba(255, 255, 255, 0.7)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
            }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Caption
            </label>
            <textarea
              readOnly
              className="w-full border border-gray-300 rounded-2xl p-4 text-sm text-gray-700 bg-white bg-opacity-50 shadow-md backdrop-blur-sm"
              style={{ height: "150px", resize: "none" }}
            ></textarea>
            <button
              type="button"
              className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-white hover:bg-opacity-70 transition relative backdrop-blur-sm"
              onClick={copyCaption}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              Copy Caption
              {copied && (
                <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1 rounded shadow-lg whitespace-nowrap">
                  Caption Copied!
                </div>
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}