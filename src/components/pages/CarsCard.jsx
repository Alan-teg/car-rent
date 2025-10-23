import React, { useEffect, useState } from 'react';
import { Star, Fuel } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CarsCard = () => {
  const [cars, setCars] = useState([]);
  const [visibleCount, setVisibleCount] = useState(4);
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  
  const handleToggleView = () => {
    setVisibleCount(showAll ? 4 : cars.length);
    setShowAll(!showAll);
  };

  const handleViewDetail = (id) => {
    navigate(`/cars/${id}`);
  };

  return (
    <div className="px-4 py-12 mx-auto max-w-7xl">

      <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-4">
        {cars.slice(0, visibleCount).map((car) => (
          <div key={car.model_id} className="flex flex-col p-6 bg-white rounded-lg shadow-sm">
            <img
              onClick={() => handleViewDetail(car.model_id)}
              src={car.model_image}
              alt={car.model_name}
              className="object-contain w-full h-48 mb-4 cursor-pointer"
            />
            <h3 className="mb-2 text-lg font-medium line-clamp-2">{car.model_name}</h3>

            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="ml-1 text-sm text-gray-600">{car.model_rating || '4.5'}</span>
              </div>
              <div className="flex items-center">
                <Fuel className="w-4 h-4 text-blue-500" />
                <span className="ml-1 text-sm text-gray-600">{car.model_fueltype || 'Essence'}</span>
              </div>
            </div>

            <p className="mb-4 text-2xl font-bold">${car.model_price || 'N/A'}</p>

            <button className="px-4 py-2 text-white bg-black rounded-full hover:bg-gray-800">
              Acheter
            </button>
          </div>
        ))}
      </div>

      {cars.length > 4 && (
        <div className="text-center">
          <button
            className="px-12 py-3 text-sm font-medium transition-colors border-2 border-gray-200 rounded-full hover:bg-gray-50"
            onClick={handleToggleView}
          >
            {showAll ? "Voir moins" : "Voir tout"}
          </button>
        </div>
      )}
    </div>
  );
};

export default CarsCard;
