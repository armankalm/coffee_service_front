import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import '../styles/StoresPage.css';

function StoresPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const cities = [
    {
      name: 'Алматы',
      stores: [
        {
          name: 'Almaty towers',
          address: 'улица Байзакова 280',
          hours: 'до 00:00'
        },
        {
          name: 'Capital tower',
          address: 'улица абиша кекильбайулы 34',
          hours: 'до 00:00'
        }
      ]
    },
    {
      name: 'Dubai',
      stores: [
        {
          name: 'bay avenue',
          address: 'bay avenue mall 133',
          hours: 'до 00:00'
        },
        {
          name: 'Emaar Square',
          address: 'AL Mustaqbal street 1',
          hours: 'до 00:00'
        }
      ]
    }
  ];

  return (
    <div className="stores-page">
      {/* Верхняя панель с поиском */}
      <div className="search-header">
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Поиск кофеен..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="map-icon-button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#666">
              <path d="M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z"/>
            </svg>
          </button>
          <button className="close-button" onClick={() => navigate('/')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#666">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Контент со списком городов и кофеен */}
      <div className="stores-content">
        {cities.map((city, cityIndex) => (
          <div key={cityIndex} className="city-section">
            <h2 className="city-name">{city.name}</h2>
            <div className="stores-list">
              {city.stores.map((store, storeIndex) => (
                <div key={storeIndex} className="store-item">
                  <h3 className="store-name">{store.name}</h3>
                  <p className="store-address">{store.address}</p>
                  <p className="store-hours">{store.hours}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StoresPage;
