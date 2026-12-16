import React from 'react';

export default function HeroBanner({
  title,
  subtitle,
  badgeText,
  badgeIcon = null,
  maxSavings = null,
  children,
}) {
  return (
    <div className="bg-gradient-to-l from-[#E2F0BD] via-emerald-50/70 to-white rounded-3xl p-6 border border-[#8DB654]/30 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div>
        {badgeText && (
          <div className="inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full text-xs font-bold text-[#8DB654] border border-[#8DB654]/30 mb-2">
            {badgeIcon}
            <span>{badgeText}</span>
          </div>
        )}
        <h2 className="text-2xl font-black text-slate-900">{title}</h2>
        {subtitle && <p className="text-sm text-slate-600 mt-1 max-w-xl">{subtitle}</p>}
      </div>

      {maxSavings && (
        <div className="text-right bg-white p-4 rounded-2xl border border-slate-200 shadow-sm w-full md:w-auto shrink-0">
          <p className="text-xs text-slate-500 font-bold">חיסכון מרבי אפשרי בסל זה:</p>
          <p className="text-3xl font-black text-[#DB5B23]">{maxSavings}</p>
        </div>
      )}

      {children && <div className="flex items-center gap-3 w-full md:w-auto">{children}</div>}
    </div>
  );
}
