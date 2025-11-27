import React from 'react';

const StarryBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#F9F7F5]">
      {/* Light Morandi / Oil Painting Gradient Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#B8BEDD] rounded-full mix-blend-multiply filter blur-[80px] opacity-30 animate-float" style={{ animationDuration: '15s' }}></div>
      <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-[#FFCDB2] rounded-full mix-blend-multiply filter blur-[80px] opacity-30 animate-float" style={{ animationDuration: '18s', animationDelay: '2s' }}></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[60%] h-[60%] bg-[#9C89B8] rounded-full mix-blend-multiply filter blur-[80px] opacity-25 animate-float" style={{ animationDuration: '20s', animationDelay: '4s' }}></div>
      <div className="absolute bottom-[10%] right-[10%] w-[40%] h-[40%] bg-[#E5989B] rounded-full mix-blend-multiply filter blur-[80px] opacity-30 animate-float" style={{ animationDuration: '12s', animationDelay: '1s' }}></div>
    </div>
  );
};

export default StarryBackground;