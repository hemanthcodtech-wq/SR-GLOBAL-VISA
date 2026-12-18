import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function LuxuryButton({
  to,
  href,
  onClick,
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
  icon = true,
}) {
  const baseClasses =
    'group relative inline-flex items-center justify-center gap-3 px-7 py-3.5 font-display text-sm font-medium tracking-wider uppercase transition-all duration-300 overflow-hidden rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] disabled:opacity-60 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-[#081C35] text-white border border-[#C9A66B]/40 hover:border-[#C9A66B] shadow-sm',
    gold:
      'bg-[#C9A66B] text-[#081C35] border border-[#C9A66B] hover:bg-[#E8D5AF] font-semibold shadow-sm',
    outline:
      'bg-transparent text-[#081C35] border border-[#081C35]/30 hover:border-[#081C35] hover:bg-[#081C35] hover:text-white',
    outlineLight:
      'bg-transparent text-white border border-white/30 hover:border-[#C9A66B] hover:text-[#C9A66B]',
  };

  const combined = `${baseClasses} ${variants[variant]} ${className}`;

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2.5">
        {children}
        {icon && (
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combined}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combined}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={combined}>
      {content}
    </button>
  );
}
