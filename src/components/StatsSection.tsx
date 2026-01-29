import React, { useEffect } from 'react';
import './StatsSection.css';

interface StatsSectionProps {
  onCardPress: (cardName: string) => void;
}

const StatsSection: React.FC<StatsSectionProps> = ({ onCardPress }) => {
  useEffect(() => {
    // Add loading animation to stats cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
      const htmlCard = card as HTMLElement;
      htmlCard.style.opacity = '0';
      htmlCard.style.transform = 'translateY(20px)';
      
      setTimeout(() => {
        htmlCard.style.transition = 'all 0.5s ease';
        htmlCard.style.opacity = '1';
        htmlCard.style.transform = 'translateY(0)';
      }, index * 100);
    });
  }, []);

  const statsData = [
    { number: '1,234', label: 'Total Users' },
    { number: '$12.5K', label: 'Revenue' },
    { number: '856', label: 'Orders' },
    { number: '+23%', label: 'Growth' }
  ];

  return (
    <section className="stats-section">
      <div className="stats-container">
        {statsData.slice(0, 2).map((stat, index) => (
          <div
            key={index}
            className="stat-card"
            onClick={() => onCardPress(stat.label)}
          >
            <div className="stat-number">{stat.number}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
      
      <div className="stats-container">
        {statsData.slice(2, 4).map((stat, index) => (
          <div
            key={index + 2}
            className="stat-card"
            onClick={() => onCardPress(stat.label)}
          >
            <div className="stat-number">{stat.number}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;