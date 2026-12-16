import React, { useState } from 'react';
import { ShoppingCart, Scale, Bot, ArrowLeft } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import StatusTag from '../components/StatusTag';

function AIRecommendationBanner({ recommendedItemText }) {
  return (
    <div className="bg-[#E2F0BD]/60 border-2 border-[#8DB654] rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[#8DB654] text-white flex items-center justify-center shrink-0 shadow">
          <Bot className="w-6 h-6" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900">המלצת אלגוריתם השלמת מלאי (AI)</h4>
          <p className="text-xs text-slate-700 mt-0.5">{recommendedItemText}</p>
        </div>
      </div>
      <span className="px-3 py-1.5 bg-white text-[#8DB654] font-bold text-xs rounded-xl border border-[#8DB654]/30 whitespace-nowrap">
        ✓ הוסף אוטומטית
      </span>
    </div>
  );
}

function QuickAddInput({ onAddItem }) {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    onAddItem(value.trim());
    setValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm flex gap-3">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="הקלד שם מוצר להוספה מהירה לרשימה (למשל: לחם דגנים, קפה, יוגורט)..."
        className="flex-1 px-5 py-3 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#8DB654] bg-slate-50 focus:bg-white transition"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-[#8DB654] text-white font-bold text-xs rounded-xl hover:bg-[#7a9f48] transition shadow"
      >
        + הוסף לרשימה
      </button>
    </form>
  );
}

function ShoppingListItemRow({ item, onToggle }) {
  return (
    <label className="flex items-center justify-between p-4 hover:bg-slate-50 cursor-pointer transition">
      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          checked={item.checked}
          onChange={() => onToggle(item.id)}
          className="w-5 h-5 rounded text-[#8DB654] focus:ring-[#8DB654]"
        />
        <span
          className={`text-sm font-semibold ${
            item.checked ? 'line-through text-slate-400' : 'text-slate-800'
          }`}
        >
          {item.name}
        </span>
      </div>
      {item.isRecipeItem ? (
        <StatusTag label={item.note} variant="recipe" />
      ) : (
        <span className="text-xs text-slate-400 font-medium">{item.note}</span>
      )}
    </label>
  );
}

function CategoryGroup({ categoryName, emoji, items, onToggleItem }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="bg-slate-100/80 px-6 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <span className="font-bold text-sm text-slate-800 flex items-center gap-2">
          <span className="text-xl">{emoji}</span>
          <span>{categoryName}</span>
        </span>
        <span className="text-xs bg-slate-200 text-slate-700 px-3 py-1 rounded-full font-bold">
          {items.length} מוצרים
        </span>
      </div>
      <div className="divide-y divide-slate-100">
        {items.map((item) => (
          <ShoppingListItemRow key={item.id} item={item} onToggle={onToggleItem} />
        ))}
      </div>
    </div>
  );
}

export default function ShoppingListView({
  categories,
  totalCount,
  onAddItem,
  onToggleItem,
  onNavigateComparison,
}) {
  return (
    <section className="space-y-6">
      <HeroBanner
        badgeText="רשימה מסונכרנת בזמן אמת"
        badgeIcon={<ShoppingCart className="w-3.5 h-3.5" />}
        title="רשימת קניות חכמה למשק הבית"
        subtitle={`ברשימה כרגע ${totalCount} מוצרים. כל שינוי מעודכן באופן מיידי אצל נועה.`}
      >
        <button
          onClick={onNavigateComparison}
          className="w-full md:w-auto px-6 py-3.5 bg-[#8DB654] hover:bg-[#7a9f48] text-white font-extrabold text-sm rounded-2xl shadow-md shadow-[#8DB654]/30 transition flex items-center justify-center gap-2"
        >
          <Scale className="w-4 h-4" />
          <span>השוואת מחירי סל זה ברשתות המזון</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </HeroBanner>

      <AIRecommendationBanner recommendedItemText='זיהינו שנשאר רק מעט חלב במקרר ותוקפו פג מחר. הוספנו אוטומטית "חלב 3% תנובה" לרשימה.' />

      <QuickAddInput onAddItem={onAddItem} />

      <div className="space-y-5">
        {categories.map((cat) => (
          <CategoryGroup
            key={cat.id}
            categoryName={cat.categoryName}
            emoji={cat.emoji}
            items={cat.items}
            onToggleItem={onToggleItem}
          />
        ))}
      </div>
    </section>
  );
}
