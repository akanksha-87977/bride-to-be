import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Heart, Users, MapPin, CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Sparkles,
      title: 'AI Virtual Try-On',
      description: 'See yourself in stunning bridal outfits before visiting stores'
    },
    {
      icon: Heart,
      title: 'Smart Recommendations',
      description: 'Personalized outfit suggestions based on your preferences and body type'
    },
    {
      icon: Users,
      title: 'Family Approval',
      description: 'Share your shortlisted looks with loved ones and get their feedback'
    },
    {
      icon: MapPin,
      title: 'Offline Boutiques',
      description: 'Connect with verified boutiques for final fittings and purchases'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Upload Your Photo',
      description: 'Start by uploading your photo for personalized try-ons'
    },
    {
      number: '02',
      title: 'Discover & Try',
      description: 'Browse curated collections and virtually try outfits'
    },
    {
      number: '03',
      title: 'Plan Your Look',
      description: 'Create complete looks with jewelry, footwear, and accessories'
    },
    {
      number: '04',
      title: 'Visit Boutique',
      description: 'Book appointments and complete your purchase offline'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Crafting Bridal <span className="italic-accent">Elegance</span>
              <br />for a Lifetime
            </h1>
            <p className="hero-description">
              Discover, visualize, and plan your dream wedding outfits with AI-powered 
              precision. Connect with premium boutiques for the perfect offline experience.
            </p>
            <div className="hero-buttons">
              <Button 
                variant="primary" 
                size="large"
                onClick={() => navigate('/try-studio')}
                icon={Sparkles}
              >
                Start Virtual Try-On
              </Button>
              <Button 
                variant="secondary" 
                size="large"
                onClick={() => navigate('/boutiques')}
              >
                Explore Boutiques
              </Button>
            </div>
          </div>
          <div className="hero-image">
            <Card variant="elevated" className="hero-image-card">
              <div className="hero-image-placeholder">
                <img 
                  src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=1000&fit=crop" 
                  alt="Elegant Indian Bride"
                />
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Why Brides Choose <span className="italic-accent">Us</span>
            </h2>
            <p className="section-description">
              An intelligent platform designed for the modern Indian bride
            </p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} variant="default" hoverable>
                  <div className="feature-card">
                    <div className="feature-icon">
                      <Icon size={32} />
                    </div>
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-description">{feature.description}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Your <span className="italic-accent">Journey</span> Begins Here
            </h2>
          </div>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <div key={index} className="step-card">
                <div className="step-number">{step.number}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <Card variant="elevated" className="cta-card">
            <div className="cta-content">
              <h2 className="cta-title">
                Ready to Find Your <span className="italic-accent">Perfect</span> Bridal Look?
              </h2>
              <p className="cta-description">
                Join thousands of brides who found their dream outfit with confidence
              </p>
              <Button 
                variant="primary" 
                size="large"
                onClick={() => navigate('/try-studio')}
              >
                Begin Your Journey
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;