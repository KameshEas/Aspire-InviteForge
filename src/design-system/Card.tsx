import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Card: React.FC<CardProps> = ({ children, className = '', ...rest }) => {
  return (
    <div className={`ds-card ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
};

export default Card;
