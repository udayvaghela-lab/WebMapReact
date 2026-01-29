import React from 'react';
import './RecentActivity.css';

const RecentActivity: React.FC = () => {
  const activities = [
    {
      title: 'New user registered',
      time: '2 hours ago'
    },
    {
      title: 'Order #1234 completed',
      time: '4 hours ago'
    },
    {
      title: 'Payment received',
      time: '6 hours ago'
    }
  ];

  return (
    <section className="dashboard-section">
      <h2 className="section-title">Recent Activity</h2>
      <div className="activity-container">
        {activities.map((activity, index) => (
          <div key={index} className="activity-item">
            <div className="activity-title">{activity.title}</div>
            <div className="activity-time">{activity.time}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentActivity;