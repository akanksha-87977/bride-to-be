import React, { useState } from 'react';
import { MapPin, Star, Phone, Calendar, Filter, Search } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import './Boutiques.css';

const Boutiques = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('all');

  const boutiques = [
    {
      id: 1,
      name: 'Royal Threads Boutique',
      location: 'South Delhi',
      city: 'Delhi',
      rating: 4.8,
      reviews: 234,
      specialization: 'Bridal Lehengas',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
      verified: true,
      distance: '2.3 km'
    },
    {
      id: 2,
      name: 'Silk & Zari Studio',
      location: 'Andheri West',
      city: 'Mumbai',
      rating: 4.9,
      reviews: 412,
      specialization: 'Traditional Sarees',
      image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400',
      verified: true,
      distance: '5.1 km'
    },
    {
      id: 3,
      name: 'Heritage Couture',
      location: 'Indiranagar',
      city: 'Bangalore',
      rating: 4.7,
      reviews: 189,
      specialization: 'Designer Collections',
      image: 'https://images.unsplash.com/photo-1469394882108-f5a9f8d4e31e?w=400',
      verified: false,
      distance: '3.7 km'
    }
  ];

  return (
    <div className="boutiques">
      {/* Header */}
      <section className="boutiques-header">
        <div className="container">
          <h1 className="boutiques-title">
            Discover <span className="italic-accent">Premium</span> Boutiques
          </h1>
          <p className="boutiques-description">
            Connect with verified boutiques and designers near you
          </p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="search-section">
        <div className="container">
          <Card variant="elevated" className="search-card">
            <div className="search-controls">
              <div className="search-box">
                <Search className="search-icon" />
                <input
                  type="text"
                  placeholder="Search boutiques, designers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>

              <select 
                className="filter-select"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
              >
                <option value="all">All Cities</option>
                <option value="Delhi">Delhi</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
              </select>

              <Button variant="outline" icon={Filter}>
                More Filters
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Boutiques List */}
      <section className="boutiques-list section">
        <div className="container">
          <div className="results-header">
            <h2>{boutiques.length} Boutiques Found</h2>
            <select className="sort-select">
              <option>Sort by Distance</option>
              <option>Sort by Rating</option>
              <option>Sort by Reviews</option>
            </select>
          </div>

          <div className="boutiques-grid">
            {boutiques.map((boutique) => (
              <Card key={boutique.id} variant="default" hoverable className="boutique-card">
                <div className="boutique-image">
                  <img src={boutique.image} alt={boutique.name} />
                  {boutique.verified && (
                    <span className="verified-badge">✓ Verified</span>
                  )}
                </div>

                <div className="boutique-content">
                  <div className="boutique-header">
                    <h3>{boutique.name}</h3>
                    <div className="boutique-rating">
                      <Star size={16} fill="currentColor" />
                      <span>{boutique.rating}</span>
                      <span className="reviews">({boutique.reviews})</span>
                    </div>
                  </div>

                  <p className="boutique-specialization">{boutique.specialization}</p>

                  <div className="boutique-location">
                    <MapPin size={16} />
                    <span>{boutique.location}, {boutique.city}</span>
                    <span className="distance">{boutique.distance} away</span>
                  </div>

                  <div className="boutique-actions">
                    <Button 
                      variant="primary" 
                      size="small"
                      icon={Calendar}
                    >
                      Book Appointment
                    </Button>
                    <button className="icon-action-btn">
                      <Phone size={20} />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Boutiques;