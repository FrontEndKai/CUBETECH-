import React from 'react';
import { Inbox } from 'lucide-react';

const EmptyState = ({
  icon: Icon = Inbox,
  title = 'No Items Found',
  description = 'There are no records to display at the moment.',
  actionButton = null,
}) => {
  return (
    <div className="empty-state">
      <Icon size={48} className="empty-icon" />
      <h3 className="empty-title">{title}</h3>
      <p className="empty-desc">{description}</p>
      {actionButton && <div>{actionButton}</div>}
    </div>
  );
};

export default EmptyState;
