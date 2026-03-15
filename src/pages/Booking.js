import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar as CalendarIcon, Clock, User, Mail, Phone, MessageSquare, Check } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import './Booking.css';

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    message: ''
  });

  const boutique = {
    name: 'Royal Threads Boutique',
    location: 'South Delhi',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400'
  };

  const availableDates = [
    '2024-02-15',
    '2024-02-16',
    '2024-02-17',
    '2024-02-19',
    '2024-02-20'
  ];

  const timeSlots = [
    '10:00 AM',
    '11:30 AM',
    '2:00 PM',
    '3:30 PM',
    '5:00 PM'
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(3);
  };

  return (
    <div className="booking">
      {/* Header */}
      <section className="booking-header">
        <div className="container">
          <h1 className="booking-title">
            Book Your <span className="italic-accent">Appointment</span>
          </h1>
          <p className="booking-description">
            Schedule a visit to {boutique.name}
          </p>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="progress-section">
        <div className="container">
          <div className="progress-steps">
            <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
              <div className="step-number">1</div>
              <span>Select Date & Time</span>
            </div>
            <div className="progress-line"></div>
            <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
              <div className="step-number">2</div>
              <span>Your Details</span>
            </div>
            <div className="progress-line"></div>
            <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
              <div className="step-number">3</div>
              <span>Confirmation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Content */}
      <section className="booking-content section">
        <div className="container">
          <div className="booking-grid">
            {/* Left: Boutique Info */}
            <Card variant="elevated" className="boutique-info-card">
              <div className="boutique-info-image">
                <img src={boutique.image} alt={boutique.name} />
              </div>
              <div className="boutique-info-content">
                <h3>{boutique.name}</h3>
                <p>{boutique.location}</p>
                <div className="info-items">
                  <div className="info-item">
                    <CalendarIcon size={18} />
                    <span>Flexible rescheduling</span>
                  </div>
                  <div className="info-item">
                    <Clock size={18} />
                    <span>1 hour session</span>
                  </div>
                  <div className="info-item">
                    <Check size={18} />
                    <span>Personal stylist included</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Right: Booking Form */}
            <div className="booking-form-container">
              {step === 1 && (
                <Card variant="default" className="booking-form-card">
                  <h2 className="form-title">Select Date & Time</h2>
                  
                  <div className="form-section">
                    <label className="form-label">Choose a Date</label>
                    <div className="date-grid">
                      {availableDates.map((date) => (
                        <button
                          key={date}
                          className={`date-btn ${formData.date === date ? 'selected' : ''}`}
                          onClick={() => setFormData({ ...formData, date })}
                        >
                          {new Date(date).toLocaleDateString('en-IN', { 
                            day: 'numeric',
                            month: 'short'
                          })}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-section">
                    <label className="form-label">Choose Time Slot</label>
                    <div className="time-grid">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          className={`time-btn ${formData.time === time ? 'selected' : ''}`}
                          onClick={() => setFormData({ ...formData, time })}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button
                    variant="primary"
                    size="large"
                    onClick={() => setStep(2)}
                    disabled={!formData.date || !formData.time}
                    className="full-width"
                  >
                    Continue
                  </Button>
                </Card>
              )}

              {step === 2 && (
                <Card variant="default" className="booking-form-card">
                  <h2 className="form-title">Your Information</h2>
                  
                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label className="form-label">
                        <User size={18} />
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="form-input"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">
                        <Mail size={18} />
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="form-input"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">
                        <Phone size={18} />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="form-input"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">
                        <MessageSquare size={18} />
                        Special Requests (Optional)
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className="form-textarea"
                        rows="4"
                      />
                    </div>

                    <div className="form-actions">
                      <Button
                        variant="outline"
                        size="large"
                        onClick={() => setStep(1)}
                        type="button"
                      >
                        Back
                      </Button>
                      <Button
                        variant="primary"
                        size="large"
                        type="submit"
                      >
                        Confirm Booking
                      </Button>
                    </div>
                  </form>
                </Card>
              )}

              {step === 3 && (
                <Card variant="elevated" className="confirmation-card">
                  <div className="confirmation-icon">
                    <Check size={64} />
                  </div>
                  <h2>Booking Confirmed!</h2>
                  <p className="confirmation-message">
                    Your appointment has been successfully booked. 
                    You'll receive a confirmation email shortly.
                  </p>
                  
                  <div className="confirmation-details">
                    <div className="detail-item">
                      <CalendarIcon size={20} />
                      <div>
                        <span className="detail-label">Date</span>
                        <span className="detail-value">
                          {new Date(formData.date).toLocaleDateString('en-IN', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="detail-item">
                      <Clock size={20} />
                      <div>
                        <span className="detail-label">Time</span>
                        <span className="detail-value">{formData.time}</span>
                      </div>
                    </div>
                  </div>

                  <div className="confirmation-actions">
                    <Button
                      variant="primary"
                      size="large"
                      onClick={() => navigate('/look-planner')}
                    >
                      Go to Look Planner
                    </Button>
                    <Button
                      variant="outline"
                      size="large"
                      onClick={() => navigate('/')}
                    >
                      Back to Home
                    </Button>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;