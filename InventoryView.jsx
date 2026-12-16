import React, { useState } from 'react';
import { House, Camera, Plus, AlertTriangle, Search, ArrowLeft } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import StatusTag from '../components/StatusTag';

function ExpiryAlertBanner({ expiringItems, onFindRecipe }) {
  return (
    <div className="bg-[#FBE577]/50 border-r-8 border-[#FFBA18] rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-2xl bg-[#FFBA18] text-white flex items-center justify-center shrink-0 shadow">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900">מוצרים הדורשים שימוש מיידי:</h4>
          <p className="text-xs text-slate-700 mt-0.5">{expiringItems}</p>
        </div>
      </div>
      <button
        onClick={onFindRecipe}
        className="px-4 py-2 bg-white hover:bg-slate-50 text-[#DB5B23] border border-[#FFBA18] rounded-xl text-xs font-bold whitespace-nowrap shadow-sm transition flex items-center gap-1.5"
      >
        <span>מצא מתכון מתאים לניצול המצרכים</span>
        <ArrowLeft className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

function InventoryControls({
  searchQuery,
  onSearchChange,
  selectedLocation,
  onLocationChange,
  countsByLocation,
}) {
  const filters = [
    { id: 'all', label: `הכל (${countsByLocation.all})` },
    { id: 'מקרר', label: `🧊 מקרר (${countsByLocation.fridge})` },
    { id: 'מזווה', label: `🥫 מזווה (${countsByLocation.pantry})` },
    { id: 'מקפיא', label: `❄️ מקפיא (${countsByLocation.freezer})` },
  ];

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="relative w-full md:w-96">
        <Search className="w-4 h-4 absolute right-4 top-3.5 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="חפש מצרך לפי שם, מותג או סוג..."
          className="w-full pr-11 pl-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#8DB654] focus:bg-white transition"
        />
      </div>

      <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
        <span className="text-xs font-bold text-slate-400 ml-2 whitespace-nowrap">מיקום בבית:</span>
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => onLocationChange(f.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition whitespace-nowrap ${
              selectedLocation === f.id
                ? 'bg-[#8DB654] text-white border-[#8DB654]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function InventoryItemCard({ item, onAdjustQuantity }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition relative flex flex-col justify-between">
      <StatusTag
        label={item.statusLabel}
        variant={item.statusVariant}
        className="absolute top-4 left-4"
      />
      <div>
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4 border ${item.iconBg}`}>
          {item.emoji}
        </div>
        <h3 className="font-bold text-base text-slate-900">{item.name}</h3>
        <p className="text-xs text-slate-500 mt-0.5">מיקום: {item.subLocation}</p>
      </div>

      <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs font-bold text-slate-700">
          כמות: {item.quantity} {item.unit}
        </span>
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => onAdjustQuantity(item.id, -1)}
            className="w-7 h-7 rounded-lg bg-white text-slate-700 text-xs font-black shadow hover:bg-slate-200"
          >
            -
          </button>
          <span className="text-xs font-bold px-1">{item.quantity}</span>
          <button
            onClick={() => onAdjustQuantity(item.id, 1)}
            className="w-7 h-7 rounded-lg bg-white text-slate-700 text-xs font-black shadow hover:bg-slate-200"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default function InventoryView({
  items,
  onAdjustQuantity,
  onOpenAddModal,
  onOpenScanModal,
  onNavigateRecipes,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');

  const countsByLocation = {
    all: items.length,
    fridge: items.filter((i) => i.location === 'מקרר').length,
    pantry: items.filter((i) => i.location === 'מזווה').length,
    freezer: items.filter((i) => i.location === 'מקפיא').length,
  };

  const filteredItems = items.filter((item) => {
    const matchesLoc = selectedLocation === 'all' || item.location === selectedLocation;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLoc && matchesSearch;
  });

  return (
    <section className="space-y-6">
      <HeroBanner
        badgeText="דשבורד מצרכים ומלאי בזמן אמת"
        badgeIcon={<House className="w-3.5 h-3.5" />}
        title="ניהול המלאי הביתי והמזווה"
        subtitle={`במלאי הביתי שלך קיימים כעת ${items.length} מצרכים. אותרו 3 מוצרים פגי תוקף שמומלץ לנצל בהקדם למניעת בזבוז.`}
      >
        <button
          onClick={onOpenScanModal}
          className="flex-1 md:flex-none px-5 py-3 bg-[#DB5B23] hover:bg-[#c44e1c] text-white rounded-2xl text-xs font-bold shadow-md shadow-[#DB5B23]/20 transition flex items-center justify-center gap-2"
        >
          <Camera className="w-4 h-4" />
          <span>צילום קבלה/מוצרים</span>
        </button>
        <button
          onClick={onOpenAddModal}
          className="flex-1 md:flex-none px-5 py-3 bg-[#8DB654] hover:bg-[#7a9f48] text-white rounded-2xl text-xs font-bold shadow-md shadow-[#8DB654]/20 transition flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>הוספת מצרך</span>
        </button>
      </HeroBanner>

      <ExpiryAlertBanner
        expiringItems="חלב 3% (מחר), שמנת חמוצה (בעוד יומיים), עגבניות חממה (בעוד 3 ימים)"
        onFindRecipe={onNavigateRecipes}
      />

      <InventoryControls
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
        countsByLocation={countsByLocation}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredItems.map((item) => (
          <InventoryItemCard
            key={item.id}
            item={item}
            onAdjustQuantity={onAdjustQuantity}
          />
        ))}
      </div>
    </section>
  );
}
