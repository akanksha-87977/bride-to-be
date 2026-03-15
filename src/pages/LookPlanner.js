import React, { useState } from 'react';
import { Plus, Save, Share2, Trash2, Edit, IndianRupee } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import './LookPlanner.css';

const LookPlanner = () => {
  const [events, setEvents] = useState([
    {
      id: 1,
      name: 'Engagement',
      outfit: 'Pink Anarkali',
      jewellery: 'Kundan Set',
      footwear: 'Embroidered Juttis',
      budget: 75000,
      locked: true
    },
    {
      id: 2,
      name: 'Mehendi',
      outfit: null,
      jewellery: null,
      footwear: null,
      budget: 50000,
      locked: false
    }
  ]);

  const totalBudget = events.reduce((sum, event) => sum + event.budget, 0);

  return (
    <div className="look-planner">
      {/* Header */}
      <section className="planner-header">
        <div className="container">
          <div className="planner-header-content">
            <div>
              <h1 className="planner-title">
                Your <span className="italic-accent">Bridal</span> Look Planner
              </h1>
              <p className="planner-description">
                Plan and organize complete looks for every wedding function
              </p>
            </div>
            <div className="planner-actions">
              <Button variant="outline" icon={Share2}>
                Share with Family
              </Button>
              <Button variant="primary" icon={Save}>
                Save All
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Budget Overview */}
      <section className="budget-overview section">
        <div className="container">
          <Card variant="elevated" className="budget-card">
            <div className="budget-content">
              <div className="budget-item">
                <span className="budget-label">Total Budget</span>
                <span className="budget-value">
                  <IndianRupee size={20} />
                  {totalBudget.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="budget-item">
                <span className="budget-label">Events Planned</span>
                <span className="budget-value">{events.length}/5</span>
              </div>
              <div className="budget-item">
                <span className="budget-label">Looks Locked</span>
                <span className="budget-value">
                  {events.filter(e => e.locked).length}/{events.length}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Event Planning Grid */}
      <section className="events-section section">
        <div className="container">
          <div className="events-header">
            <h2>Wedding Events</h2>
            <Button variant="secondary" size="small" icon={Plus}>
              Add Event
            </Button>
          </div>

          <div className="events-grid">
            {events.map((event) => (
              <Card key={event.id} variant="default" className="event-card">
                <div className="event-header">
                  <h3>{event.name}</h3>
                  <div className="event-actions">
                    <button className="icon-btn">
                      <Edit size={18} />
                    </button>
                    <button className="icon-btn">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="event-budget">
                  <IndianRupee size={16} />
                  <span>{event.budget.toLocaleString('en-IN')}</span>
                </div>

                <div className="look-items">
                  <LookItem 
                    label="Outfit" 
                    value={event.outfit} 
                    locked={event.locked}
                  />
                  <LookItem 
                    label="Jewellery" 
                    value={event.jewellery} 
                    locked={event.locked}
                  />
                  <LookItem 
                    label="Footwear" 
                    value={event.footwear} 
                    locked={event.locked}
                  />
                </div>

                <div className="event-footer">
                  {event.locked ? (
                    <span className="lock-status locked">✓ Look Locked</span>
                  ) : (
                    <Button variant="outline" size="small">
                      Complete Look
                    </Button>
                  )}
                </div>
              </Card>
            ))}

            {/* Add New Event Card */}
            <Card variant="bordered" className="add-event-card">
              <button className="add-event-btn">
                <Plus size={32} />
                <span>Add Another Event</span>
              </button>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="quick-actions section">
        <div className="container">
          <Card variant="elevated" className="actions-card">
            <h3>Ready for the Next Step?</h3>
            <p>Book appointments with boutiques to try your shortlisted looks</p>
            <div className="actions-buttons">
              <Button variant="primary" size="large">
                Find Boutiques Near You
              </Button>
              <Button variant="secondary" size="large">
                Share with Family
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

const LookItem = ({ label, value, locked }) => (
  <div className="look-item">
    <span className="look-label">{label}</span>
    {value ? (
      <span className="look-value">{value}</span>
    ) : (
      <button className="look-add">+ Add</button>
    )}
  </div>
);

export default LookPlanner;