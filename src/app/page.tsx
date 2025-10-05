/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useRef } from "react";
import { Upload, ImagePlus } from "lucide-react";

// In-memory storage for the uploaded image
let uploadedImageData: string | null = null;

export function setUploadedImage(data: string) {
  uploadedImageData = data;
}

export function getUploadedImage() {
  return uploadedImageData;
}

export default function LandingPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageData = event.target?.result as string;
        if (imageData) {
          // Store in memory
          setUploadedImage(imageData);
          // Navigate to preview
          window.location.href = "/Preview";
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-between overflow-hidden">
      {/* Enhanced 3D Pyramid Grid Background - Full Screen */}
      <div className="fixed inset-0 z-0" style={{ perspective: '1000px' }}>
        {/* Base grid layer with 3D transform */}
        <div 
          className="absolute inset-0 w-full h-full" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(66, 133, 244, 0.15) 2px, transparent 2px),
              linear-gradient(90deg, rgba(66, 133, 244, 0.15) 2px, transparent 2px)
            `,
            backgroundSize: '60px 60px',
            transform: 'rotateX(60deg) scale(2)',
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
          0% { transform: rotateX(60deg) scale(2) translateY(0); }
          100% { transform: rotateX(60deg) scale(2) translateY(-60px); }
        }
        @keyframes colorShift {
          0%, 100% { 
            opacity: 0.5;
          }
          50% { 
            opacity: 1;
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
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>

      {/* Header */}
      <header className="flex items-center justify-center pt-4 pb-10 relative z-10">
        <img src="/GDGLOGO.png" alt="GDG Logo" className="w-96 h-auto" />
      </header>

      <main className="flex flex-col items-center gap-4 relative z-10 mt-4 mb-5 px-4">
        {/* Frame and Mascot Container */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-0">
          {/* Frame with Upload Button */}
          <div className="relative w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] lg:w-[530px] lg:h-[530px] z-20">
            <div className="w-full h-full bg-white rounded-xl flex items-center justify-center p-0 overflow-hidden shadow-2xl">
              <img
                src="/DPFrame.png"
                alt="GDG Frame"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
            
            {/* Upload Button Centered in Frame */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
              <div 
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center cursor-pointer bg-white bg-opacity-80 hover:bg-opacity-100 transition-all shadow-lg"
                onClick={handleUpload}
              >
                <ImagePlus size={28} className="text-blue-600 sm:w-10 sm:h-10" strokeWidth={1.5} />
              </div>
              <button
                onClick={handleUpload}
                className="flex items-center justify-center gap-1 px-3 py-1 sm:px-4 sm:py-1.5 rounded-lg text-white font-medium text-xs transition-all duration-300 transform hover:scale-105 hover:shadow-md"
                style={{
                  background: 'linear-gradient(145deg, #4285F4 0%, #1a73e8 50%, #0d47a1 100%)',
                  boxShadow: '0 4px 10px rgba(66, 133, 244, 0.3), inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.2)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
              >
                <Upload size={14} /> Upload
              </button>
            </div>
          </div>

          {/* Mascot with Cloud - Desktop only */}
          <div className="hidden lg:flex flex-col items-start gap-4 -ml-16 z-50">
            <div 
              className="relative"
              style={{
                animation: 'float 3s ease-in-out infinite',
              }}
            >
              <img
                src="/sparky.png"
                alt="Sparky Mascot"
                className="w-[550px] h-[550px] object-contain"
                style={{
                  filter: 'drop-shadow(0 0 20px #faffc7ff) drop-shadow(0 0 40px #c7e0ffff)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          title="Upload your file"
          placeholder="Select a file"
        />
      </main>

      <footer className="w-full text-center mt-10 mb-4 relative z-10">
      </footer>
    </div>
  );
}