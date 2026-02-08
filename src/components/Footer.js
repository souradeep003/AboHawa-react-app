import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="text-center">
          <p className="text-sm opacity-75">
            Weather data powered by wttr.in
          </p>
          <p className="text-xs opacity-50 mt-2">
            © 2026 Weather Forecast App. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;