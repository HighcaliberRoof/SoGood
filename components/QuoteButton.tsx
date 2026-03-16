'use client';

import { openQuoteModal } from './QuoteModalProvider';

interface QuoteButtonProps {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function QuoteButton({ children = 'GET A FREE ESTIMATE', className, onClick }: QuoteButtonProps) {
  const handleClick = () => {
    openQuoteModal();
    onClick?.();
  };
  return (
    <button
      type="button"
      onClick={handleClick}
      className={className}
    >
      {children}
    </button>
  );
}
