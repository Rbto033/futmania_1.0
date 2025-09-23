import React from 'react';

const FloatingFootballs: React.FC = () => {
  // Generate random footballs with different sizes, positions, and animation durations
  const footballs = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    size: Math.random() * 20 + 15, // 15-35px
    left: Math.random() * 100, // 0-100%
    animationDuration: Math.random() * 15 + 20, // 20-35s
    animationDelay: Math.random() * 10, // 0-10s
    opacity: Math.random() * 0.2 + 0.05, // 0.05-0.25
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {footballs.map((football) => (
        <div
          key={football.id}
          className="absolute animate-float"
          style={{
            left: `${football.left}%`,
            width: `${football.size}px`,
            height: `${football.size}px`,
            animationDuration: `${football.animationDuration}s`,
            animationDelay: `${football.animationDelay}s`,
            opacity: football.opacity,
          }}
        >
          <div 
            className="w-full h-full rounded-full bg-gradient-to-br from-white via-gray-100 to-gray-200 dark:from-gray-600 dark:via-gray-700 dark:to-gray-800 shadow-lg transform rotate-12"
            style={{
              background: `
                radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8) 0%, transparent 50%),
                conic-gradient(from 0deg, #000 0deg 36deg, #fff 36deg 72deg, #000 72deg 108deg, #fff 108deg 144deg, #000 144deg 180deg, #fff 180deg 216deg, #000 216deg 252deg, #fff 252deg 288deg, #000 288deg 324deg, #fff 324deg 360deg)
              `,
              border: '2px solid #333',
            }}
          >
            {/* Football pattern */}
            <div className="absolute inset-0 rounded-full">
              {/* Pentagon in center */}
              <div 
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-black"
                style={{
                  clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
                }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FloatingFootballs;