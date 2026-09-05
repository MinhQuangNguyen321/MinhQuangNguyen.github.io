import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface Button21OaksProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'indigo' | 'cyan';
  className?: string;
  target?: string;
  rel?: string;
  icon?: React.ReactNode;
}

export const Button21Oaks: React.FC<Button21OaksProps> = ({
  children,
  href,
  onClick,
  variant = 'indigo',
  className = '',
  target,
  rel,
  icon,
}) => {
  const isCyan = variant === 'cyan';
  const defaultIcon = icon || <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />;

  const innerContent = (
    <>
      <div className="icon_box is-left">
        {defaultIcon}
      </div>
      <div className="text_box">
        {children}
      </div>
      <div className="icon_box is-right">
        {defaultIcon}
      </div>
    </>
  );

  const combinedClasses = `button-21oaks ${isCyan ? 'is-cyan' : ''} ${className}`;

  if (href) {
    return (
      <a 
        href={href} 
        onClick={onClick}
        target={target} 
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={combinedClasses}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button 
      type="button" 
      onClick={onClick}
      className={combinedClasses}
    >
      {innerContent}
    </button>
  );
};
