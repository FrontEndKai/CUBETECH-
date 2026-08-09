import React from 'react';

const StatCard = ({ icon: Icon, title, value, color = 'var(--color-primary)', bg = 'var(--color-primary-light)' }) => {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ backgroundColor: bg, color }}>
        <Icon size={24} />
      </div>
      <div>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{title}</div>
      </div>
    </div>
  );
};

export default StatCard;
