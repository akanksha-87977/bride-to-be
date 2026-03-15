import React, { useState } from 'react';
import { Upload, Sparkles, Camera, Palette, Ruler, Sun } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import './TryStudio.css';

const TryStudio = () => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [selectedOutfit, setSelectedOutfit] = useState(null);

  const outfits = [
    {
      id: 1,
      name: 'Royal Red Lehenga',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400',
      color: 'Red',
      type: 'Lehenga'
    },
    {
      id: 2,
      name: 'Emerald Green Saree',
      image: 'https://images.unsplash.com/photo-1583391733981-5c3f1f1e39f3?w=400',
      color: 'Green',
      type: 'Saree'
    },
    {
      id: 3,
      name: 'Pink Anarkali',
      image: 'https://images.unsplash.com/photo-1596462502278-27a93d8e2125?w=400',
      color: 'Pink',
      type: 'Anarkali'
    },
    {
      id: 4,
      name: 'Golden Sharara',
      image: 'https://images.unsplash.com/photo-1617626867869-9ee7a0f5b4f9?w=400',
      color: 'Gold',
      type: 'Sharara'
    }
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="try-studio">
      {/* Header */}
      <section className="studio-header">
        <div className="container">
          <h1 className="studio-title">
            AI <span className="italic-accent">Bridal</span> Try Studio
          </h1>
          <p className="studio-description">
            Upload your photo and virtually try on stunning bridal outfits
          </p>
        </div>
      </section>

      {/* Main Studio */}
      <section className="studio-main section">
        <div className="container">
          <div className="studio-grid">
            {/* Left: Upload & Preview */}
            <div className="studio-left">
              <Card variant="elevated">
                <div className="upload-section">
                  {!uploadedImage ? (
                    <div className="upload-placeholder">
                      <input
                        type="file"
                        id="photo-upload"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                      />
                      <label htmlFor="photo-upload" className="upload-label">
                        <Camera size={48} className="upload-icon" />
                        <h3>Upload Your Photo</h3>
                        <p>Click to browse or drag and drop</p>
                        <Button variant="primary" size="medium">
                          Choose Photo
                        </Button>
                      </label>
                    </div>
                  ) : (
                    <div className="preview-section">
                      <div className="preview-image">
                        <img src={uploadedImage} alt="Your photo" />
                        {selectedOutfit && (
                          <div className="outfit-overlay">
                            <img src={selectedOutfit.image} alt={selectedOutfit.name} />
                          </div>
                        )}
                      </div>
                      <div className="preview-actions">
                        <Button 
                          variant="outline" 
                          size="small"
                          onClick={() => setUploadedImage(null)}
                        >
                          Change Photo
                        </Button>
                        {selectedOutfit && (
                          <Button variant="primary" size="small">
                            Save to Planner
                          </Button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              {/* AI Suggestions */}
              {uploadedImage && (
                <Card variant="default" className="ai-suggestions">
                  <div className="suggestions-content">
                    <Sparkles className="suggestions-icon" />
                    <div>
                      <h4>AI Recommendations</h4>
                      <ul className="suggestions-list">
                        <li><Palette size={16} /> Colors that enhance your skin tone: Red, Maroon, Gold</li>
                        <li><Ruler size={16} /> Best fit for your body type: A-line Lehenga</li>
                        <li><Sun size={16} /> Recommended for: Evening/Reception</li>
                      </ul>
                    </div>
                  </div>
                </Card>
              )}
            </div>

            {/* Right: Outfit Catalog */}
            <div className="studio-right">
              <div className="catalog-header">
                <h3>Choose an Outfit</h3>
                <div className="catalog-filters">
                  <select className="filter-select">
                    <option>All Types</option>
                    <option>Lehenga</option>
                    <option>Saree</option>
                    <option>Anarkali</option>
                  </select>
                  <select className="filter-select">
                    <option>All Colors</option>
                    <option>Red</option>
                    <option>Green</option>
                    <option>Pink</option>
                  </select>
                </div>
              </div>

              <div className="outfits-grid">
                {outfits.map((outfit) => (
                  <Card
                    key={outfit.id}
                    variant="default"
                    hoverable
                    className={`outfit-card ${selectedOutfit?.id === outfit.id ? 'selected' : ''}`}
                    onClick={() => setSelectedOutfit(outfit)}
                  >
                    <div className="outfit-image">
                      <img src={outfit.image} alt={outfit.name} />
                    </div>
                    <div className="outfit-info">
                      <h4>{outfit.name}</h4>
                      <p>{outfit.type} • {outfit.color}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TryStudio;