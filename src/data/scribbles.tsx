import React from 'react';

interface ScribbleProps {
  className?: string;
  color?: string;
}

export const ScribbleUnderline: React.FC<ScribbleProps> = ({ 
  className = "w-full h-3 -bottom-2 left-0 absolute", 
  color = "#00F2FE" 
}) => (
  <svg 
    viewBox="0 0 260 18" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={`${className} pointer-events-none`}
    preserveAspectRatio="none"
  >
    <path 
      d="M3 13.5C48 5.5 125 4 257 9C215 15 88 17 38 12" 
      stroke={color} 
      strokeWidth="3.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className="scribble-path"
    />
  </svg>
);

export const ScribbleDoubleUnderline: React.FC<ScribbleProps> = ({ 
  className = "w-full h-4 -bottom-3 left-0 absolute", 
  color = "#6366F1" 
}) => (
  <svg 
    viewBox="0 0 320 22" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={`${className} pointer-events-none`}
    preserveAspectRatio="none"
  >
    <path 
      d="M4 11C65 4.5 178 3.5 316 8.5" 
      stroke={color} 
      strokeWidth="3" 
      strokeLinecap="round" 
      className="scribble-path"
    />
    <path 
      d="M12 18C82 12.5 195 13 298 16.5" 
      stroke={color} 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      opacity="0.8"
      className="scribble-path"
    />
  </svg>
);

export const ScribbleCircle: React.FC<ScribbleProps> = ({ 
  className = "absolute -inset-3 pointer-events-none", 
  color = "#10B981" 
}) => (
  <svg 
    viewBox="0 0 160 65" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
    preserveAspectRatio="none"
  >
    <path 
      d="M24 33C24 16 55 7 92 6C134 5 152 20 152 35C152 52 119 60 76 60C32 60 7 48 8 31C9 17 42 10 75 9" 
      stroke={color} 
      strokeWidth="2.8" 
      strokeLinecap="round" 
      className="scribble-path"
    />
  </svg>
);

export const ScribbleArrow: React.FC<ScribbleProps> = ({ 
  className = "w-10 h-10 inline-block", 
  color = "#F59E0B" 
}) => (
  <svg 
    viewBox="0 0 48 48" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={`${className} pointer-events-none`}
  >
    <path 
      d="M10 38C15 28 24 16 38 12M38 12L27 10M38 12L36 23" 
      stroke={color} 
      strokeWidth="3.2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className="scribble-path"
    />
  </svg>
);

export const ScribbleSparkle: React.FC<ScribbleProps> = ({ 
  className = "w-6 h-6", 
  color = "#00F2FE" 
}) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={`${className} pointer-events-none`}
  >
    <path 
      d="M12 2C12 7.5 7.5 12 2 12C7.5 12 12 16.5 12 22C12 16.5 16.5 12 22 12C16.5 12 12 7.5 12 2Z" 
      fill={color} 
      className="animate-pulse"
    />
  </svg>
);
