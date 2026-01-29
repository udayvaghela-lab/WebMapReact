import React, { useState } from 'react';
import StatsSection from './StatsSection';
import QuickActions from './QuickActions';
import MapSection from './MapSection';
import RecentActivity from './RecentActivity';
import Notification from './Notification';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const [notification, setNotification] = useState<string | null>(null);

  const handleCardPress = (cardName: string) => {
    console.log(`${cardName} card pressed`);
    setNotification(`${cardName} clicked!`);
    
    // Auto-hide notification after 3 seconds
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <h1 className="header-title">Dashboard</h1>
        <p className="header-subtitle">Welcome back!</p>
      </header>

      {/* Stats Cards */}
      <StatsSection onCardPress={handleCardPress} />

      {/* Quick Actions */}
      <QuickActions onActionPress={handleCardPress} />

      {/* Map Section */}
      <MapSection />

      {/* Recent Activity */}
      <RecentActivity />

      {/* Notification */}
      {notification && (
        <Notification 
          message={notification} 
          onClose={() => setNotification(null)} 
        />
      )}
    </div>
  );
};

export default Dashboard;