import React from 'react';
import { FiMapPin, FiX } from 'react-icons/fi';
import '../styles/LocationList.css';

const LocationList = ({ locations, selectedLocation, onSelectLocation, onRemoveLocation }) => {
  return (
    <div className="location-list">
      <h3>Saved Locations</h3>
      <div className="locations">
        {locations.map((location) => (
          <div
            key={location.id}
            className={`location-item ${
              selectedLocation.id === location.id ? 'active' : ''
            }`}
            onClick={() => onSelectLocation(location)}
          >
            <FiMapPin className="pin-icon" />
            <span className="location-name">{location.name}</span>
            {locations.length > 1 && (
              <button
                className="remove-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveLocation(location.id);
                }}
              >
                <FiX />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LocationList;