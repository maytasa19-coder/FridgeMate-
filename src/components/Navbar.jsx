import React from 'react';
import {
  ShoppingBasket,
  Home,
  Archive,
  Utensils,
  ListChecks,
  Scale,
  Bell,
} from 'lucide-react';

export default function Navbar({
  activeTab,
  onTabChange,
  shoppingListCount,
  householdName,
  user,
}) {
  const navItems = [
    { id: 'home', label: 'מסך בית', icon: Home },
    { id: 'pantry', label: 'המלאי הביתי', icon: Archive },
    { id: 'recipes', label: 'התאמת מתכונים', icon: Utensils },
    { id: 'cart', label: 'רשימת קניות', icon: ListChecks, badge: shoppingListCount },
    { id: 'comparison', label: 'השוואת מחירי סל', icon: Scale },
  ];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo & Tagline */}
        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => onTabChange('home')}
        >
          <div className="w-12 h-12 rounded-2xl bg-[#8DB654] flex items-center justify-center text-white shadow-md shadow-[#8DB654]/30">
            <ShoppingBasket className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-2xl text-slate-900 tracking-tight">FridgeMate</h1>
              <span className="bg-[#E2F0BD] text-[#8DB654] text-[11px] font-bold px-2 py-0.5 rounded-md border border-[#8DB654]/30">
                WEB
              </span>
            </div>
            <p className="text-xs text-slate-500">מערכת חכמה לניהול המזווה, מתכונים וחיסכון בקניות</p>
          </div>
        </div>

        {/* Top Main Web Navigation Menu */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition flex items-center gap-2 ${
                  isActive
                    ? 'text-[#8DB654] border-b-[3px] border-[#8DB654] font-bold bg-[#E2F0BD]/30'
                    : 'text-slate-700 hover:bg-white/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span className="bg-[#DB5B23] text-white text-xs px-2 py-0.5 rounded-full font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Status & Quick Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-[#E2F0BD]/60 border border-[#8DB654]/40 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700">
            <span className="w-2.5 h-2.5 rounded-full bg-[#8DB654] animate-pulse"></span>
            <span>{householdName}</span>
          </div>

          <button className="relative w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#DB5B23] rounded-full border-2 border-white"></span>
          </button>

          <div
            onClick={() => onTabChange('home')}
            className="flex items-center gap-3 cursor-pointer pl-1 border-r pr-4 border-slate-200"
          >
            <div className="w-10 h-10 rounded-xl bg-[#8DB654] text-white font-bold flex items-center justify-center shadow-sm">
              {user.initials}
            </div>
            <div className="hidden xl:block text-right">
              <p className="text-xs font-bold text-slate-800">{user.name}</p>
              <p className="text-[11px] text-slate-500">{user.subtitle}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Strip */}
      <div className="lg:hidden flex overflow-x-auto bg-slate-100 px-4 py-2 border-t border-slate-200 gap-2 text-xs font-bold">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`whitespace-nowrap px-3 py-1.5 rounded-lg shadow-sm ${
              activeTab === item.id ? 'bg-[#8DB654] text-white' : 'bg-white text-slate-700'
            }`}
          >
            {item.label} {item.badge !== undefined ? `(${item.badge})` : ''}
          </button>
        ))}
      </div>
    </header>
  );
}
