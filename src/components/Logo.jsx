import React from 'react';

export default function Logo({ className = "h-8", alt = "BOT Logo" }) {
  return (
    <img
      src="/logo.png"
      alt={alt}
      className={`${className} object-contain`}
    />
  );
}
