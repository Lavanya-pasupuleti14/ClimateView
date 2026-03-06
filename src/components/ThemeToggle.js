import React, { useState } from 'react';
import { WiDaySunny, WiNightClear } from 'react-icons/wi';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.body.classList.toggle('dark-mode');
  };

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {isDark ? <WiDaySunny /> : <WiNightClear />}
    </button>
  );
};

export default ThemeToggle;