import React, { useState, useRef, useEffect } from 'react';
import {
  ShoppingBasket,
  Home,
  Archive,
  Utensils,
  ListChecks,
  Scale,
  ChevronDown,
  LogIn,
  LogOut,
} from 'lucide-react';

export default function Navbar({
  activeTab,
  onTabChange,
  shoppingListCount,
  user,
  isLoggedIn,
  onAuthToggle,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  useEffect(() => {
    const closeOutside = (event) => {
      if (!menuRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);
  const navItems = [
    { id: 'home', label: 'דף בית', icon: Home },
    { id: 'pantry', label: 'המלאי הביתי', icon: Archive },
    { id: 'recipes', label: 'התאמת מתכונים', icon: Utensils },
    { id: 'cart', label: 'רשימת קניות', icon: ListChecks, badge: shoppingListCount },
    { id: 'comparison', label: 'השוואת מחירי סל', icon: Scale },
  ];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div dir="rtl" className="max-w-7xl mx-auto px-3 sm:px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => onTabChange('home')}
        >
          <div className="w-12 h-12 rounded-2xl bg-[#8DB654] flex items-center justify-center text-white shadow-md shadow-[#8DB654]/30">
            <ShoppingBasket className="w-6 h-6" />
          </div>
          <h1 className="font-extrabold text-2xl text-slate-900 tracking-tight">FridgeMate</h1>
        </div>

        {/* Top Main Web Navigation Menu */}
        <nav className="hidden xl:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`px-3 py-2.5 whitespace-nowrap rounded-xl text-sm font-semibold transition flex items-center gap-2 ${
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

        {/* Account dropdown */}
        <div className="relative shrink-0" ref={menuRef}>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="account-dropdown"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex items-center gap-2 rounded-xl px-2 py-2 hover:bg-slate-100 transition"
          >
            <span className="w-10 h-10 rounded-xl bg-[#8DB654] text-white font-bold flex items-center justify-center shadow-sm">
              {isLoggedIn ? user.initials : <LogIn className="w-5 h-5" />}
            </span>
            <span className="text-xs font-bold text-slate-800">{isLoggedIn ? user.name : 'אורח'}</span>
            <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
          </button>
          {menuOpen && (
            <div id="account-dropdown" className="absolute left-0 top-full mt-2 w-40 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg z-50">
              <button
                type="button"
                onClick={() => { setMenuOpen(false); onAuthToggle(); }}
                className="w-full flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 text-right"
              >
                {isLoggedIn ? <LogOut className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
                {isLoggedIn ? 'התנתקות' : 'התחברות'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Navigation Strip */}
      <div dir="rtl" className="xl:hidden flex overflow-x-auto bg-slate-100 px-4 py-2 border-t border-slate-200 gap-2 text-xs font-bold">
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
