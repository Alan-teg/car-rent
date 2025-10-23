import React, { useState } from 'react';
import { Star, Fuel } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import img1 from "../../assets/images/img1.jpg";
import img2 from "../../assets/images/img2.jpg";
import img3 from "../../assets/images/img3.jpg";
import img4 from "../../assets/images/img4.jpg";
import img5 from "../../assets/images/img5.jpg";

const CarsCard = () => {
  const navigate = useNavigate();
  const [visibleCount, setVisibleCount] = useState(4);
  const [showAll, setShowAll] = useState(false);

  // ✅ Données locales comme Fakestore API
  const cars = [
    {
      id: 1,
      name: "Toyota Corolla",
      price: 25000,
      image: img1,
      fuel: "Essence",
      rating: 4.5
    },
    {
      id: 2,
      name: "Honda Civic",
      price: 27000,
      image: img2,
      fuel: "Essence",
      rating: 4.7
    },
    {
      id: 3,
      name: "BMW X5",
      price: 50000,
      image: img3,
      fuel: "Diesel",
      rating: 4.8
    },
    {
      id: 4,
      name: "Mercedes C-Class",
      price: 45000,
      image: img4,
      fuel: "Diesel",
      rating: 4.6
    },
    {
      id: 5,
      name: "Audi A4",
      price: 42000,
      image: img5,
      fuel: "Essence",
      rating: 4.5
    }
  ];

  const handleToggleView = () => {
    setVisibleCount(showAll ? 4 : cars.length);
    setShowAll(!showAll);
  };

  const handleViewDetail = (id) => {
    navigate(`/cars/${id}`);
  };

  return (
    <div className="px-4 py-12 mx-auto max-w-7xl">
      <h1 className="mb-12 text-4xl font-black tracking-tight text-center text-gray-800">
         NOUVEAUX MODÈLES
      </h1>

      <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-4">
        {cars.slice(0, visibleCount).map(car => (
          <div key={car.id} className="flex flex-col p-6 transition-shadow bg-white rounded-lg shadow-sm hover:shadow-md">
            <img
              onClick={() => handleViewDetail(car.id)}
              src={car.image}
              alt={car.name}
              className="object-cover w-full h-48 mb-4 rounded-md cursor-pointer"
            />
            <h3 className="mb-2 text-lg font-semibold text-gray-800 line-clamp-2">{car.name}</h3>

            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="ml-1 text-sm text-gray-600">{car.rating}</span>
              </div>
              <div className="flex items-center">
                <Fuel className="w-4 h-4 text-blue-500" />
                <span className="ml-1 text-sm text-gray-600">{car.fuel}</span>
              </div>
            </div>

            <p className="mb-4 text-2xl font-bold text-gray-900">${car.price}</p>

            <button className="px-4 py-2 text-white bg-black rounded-full hover:bg-gray-800">
              Ajouter
            </button>
          </div>
        ))}
      </div>

      {cars.length > 4 && (
        <div className="text-center">
          <button
            onClick={handleToggleView}
            className="px-12 py-3 text-sm font-medium transition-colors border-2 border-gray-200 rounded-full hover:bg-gray-50"
          >
            {showAll ? 'Voir moins' : 'Voir tout'}
          </button>
        </div>
      )}
    </div>
  );
};

export default CarsCard;
