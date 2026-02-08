import React from 'react';

const WeatherCard = ({ title, value, icon: Icon }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-3">
      <div className="bg-blue-100 p-3 rounded-full">
        <Icon className="w-6 h-6 text-blue-600" />
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-lg font-semibold text-gray-800">{value}</p>
      </div>
    </div>
  );
};

export default WeatherCard;