import React from 'react';

type Variant = 'primary' | 'ghost';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'ghost',
  size = 'md',
  className = '',
  children,
  ...rest
}) => {
  const variantClass = variant === 'primary' ? 'ds-button--primary' : 'ds-button--ghost';
  const sizeStyle =
    size === 'sm' ? { padding: '6px 10px', fontSize: '13px' } : size === 'lg' ? { padding: '10px 14px', fontSize: '16px' } : {};

  return (
    <button
      className={`ds-button ${variantClass} ${className}`.trim()}
      style={sizeStyle}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
