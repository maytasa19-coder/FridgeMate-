import React from 'react';

const variantStyles = {
  danger: 'bg-[#DB5B23] text-white shadow-sm',
  warning: 'bg-[#FFBA18] text-slate-900 shadow-sm',
  success: 'bg-[#E2F0BD] text-emerald-800 border border-[#8DB654]/30',
  solidSuccess: 'bg-[#8DB654] text-white shadow-md',
  recipe: 'bg-orange-50 text-[#DB5B23] border border-orange-200 rounded-lg',
};

export default function StatusTag({ label, variant = 'success', icon = null, className = '' }) {
  const style = variantStyles[variant] || variantStyles.success;
  const shape = variant === 'recipe' ? 'rounded-lg px-2.5 py-1' : 'rounded-full px-3 py-0.5';

  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] font-extrabold ${shape} ${style} ${className}`}>
      {icon}
      {label}
    </span>
  );
}
