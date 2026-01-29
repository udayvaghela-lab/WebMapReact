import React from 'react';
import './QuickActions.css';

interface QuickActionsProps {
  onActionPress: (actionName: string) => void;
}

const QuickActions: React.FC<QuickActionsProps> = ({ onActionPress }) => {
  const actions = ['Add User', 'View Reports', 'Settings'];

  return (
    <section className="dashboard-section">
      <h2 className="section-title">Quick Actions</h2>
      <div className="actions-container">
        {actions.map((action, index) => (
          <button
            key={index}
            className="action-button"
            onClick={() => onActionPress(action)}
          >
            {action}
          </button>
        ))}
      </div>
    </section>
  );
};

export default QuickActions;