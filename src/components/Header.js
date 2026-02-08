import React from 'react';
import { Cloud } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Cloud className="w-8 h-8" />
            <h1 className="text-2xl font-bold">AboHawa</h1>
          </div>
          <p className="text-sm opacity-90">Real-time weather updates</p>
        </div>
      </div>
    </header>
  );
};

export default Header;