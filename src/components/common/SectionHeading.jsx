import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignClass} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-3 mb-4 ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span className="h-[1px] w-8 bg-[#C9A66B]" />
          <span className="font-display text-xs uppercase tracking-[0.25em] text-[#C9A66B] font-semibold">
            {eyebrow}
          </span>
          {align === 'center' && <span className="h-[1px] w-8 bg-[#C9A66B]" />}
        </div>
      )}
      <h2
        className={`font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-medium tracking-tight ${
          dark ? 'text-white' : 'text-[#081C35]'
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className="italic text-[#C9A66B] font-normal">{highlight}</span>
        )}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-slate-300' : 'text-[#64748B]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
