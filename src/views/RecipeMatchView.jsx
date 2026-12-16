import React, { useState } from 'react';
import { Sparkles, Clock, ShoppingCart } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import StatusTag from '../components/StatusTag';

function RecipeFilterBar({ activeFilter, onFilterChange, totalCount }) {
  const filters = [
    { id: 'all', label: `כל הצעות המתכונים (${totalCount})` },
    { id: 'quick', label: "⏱️ מהיר (עד 20 דק')" },
    { id: 'vegetarian', label: '🥗 צמחוני' },
    { id: 'expiring', label: '🔥 ניצול פגי תוקף', highlight: true },
  ];

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-slate-400 ml-2">סינון לפי סוג:</span>
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => onFilterChange(f.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
              activeFilter === f.id
                ? 'bg-[#8DB654] text-white border-[#8DB654]'
                : f.highlight
                ? 'bg-[#FFBA18]/20 text-slate-800 border-[#FFBA18]'
                : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <span className="text-xs text-slate-500 font-medium">ממויין לפי: % התאמה למצרכים בבית</span>
    </div>
  );
}

function IngredientsBreakdown({ availableIngredients, missingIngredients }) {
  return (
    <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs">
      <p className="font-bold text-slate-800">מצרכים קיימים בבית ({availableIngredients.length}):</p>
      <p className="text-emerald-700 font-medium">✓ {availableIngredients.join(', ')}</p>

      <p className="font-bold text-slate-800 pt-1">
        {missingIngredients.length > 0 ? `מצרכים חסרים (${missingIngredients.length}):` : 'מצרכים חסרים:'}
      </p>
      {missingIngredients.length > 0 ? (
        <p className="text-[#DB5B23] font-bold">✕ {missingIngredients.join(', ')}</p>
      ) : (
        <p className="text-emerald-700 font-bold">אין חוסרים! כל המצרכים במלאי</p>
      )}
    </div>
  );
}

function RecipeCard({ recipe, onAddMissingToCart }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition">
      <div>
        <div className="relative h-52 bg-slate-200 overflow-hidden">
          <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
          <StatusTag
            label={recipe.matchLabel}
            variant={recipe.matchVariant === 'success' ? 'solidSuccess' : 'warning'}
            className="absolute top-4 right-4 text-xs px-3.5 py-1.5"
          />
          <span className="absolute bottom-4 left-4 bg-slate-900/80 text-white text-xs px-3 py-1.5 rounded-xl backdrop-blur-md font-bold inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>{recipe.prepTime}</span>
          </span>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-slate-900 text-xl">{recipe.title}</h3>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${recipe.tagStyle}`}>
              {recipe.tag}
            </span>
          </div>
          <p className="text-xs text-slate-600 mb-4">{recipe.description}</p>

          <IngredientsBreakdown
            availableIngredients={recipe.availableIngredients}
            missingIngredients={recipe.missingIngredients}
          />
        </div>
      </div>

      <div className="p-5 bg-slate-50/80 border-t border-slate-100 flex items-center gap-3">
        {recipe.missingIngredients.length > 0 ? (
          <button
            onClick={() => onAddMissingToCart(recipe.missingIngredients)}
            className="flex-1 py-3 bg-[#FBE577] hover:bg-[#f5dc58] text-slate-900 font-extrabold rounded-2xl text-xs transition shadow-sm flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-4 h-4 text-[#DB5B23]" />
            <span>הוסף רכיבים חסרים לסל</span>
          </button>
        ) : (
          <span className="flex-1 py-3 bg-emerald-100 text-emerald-800 font-bold rounded-2xl text-xs text-center border border-emerald-300">
            ✓ מוכן להכנה עכשיו
          </span>
        )}
        <button className="px-5 py-3 bg-[#8DB654] text-white rounded-2xl text-xs font-bold hover:bg-[#7a9f48] transition">
          לצפייה במתכון
        </button>
      </div>
    </div>
  );
}

export default function RecipeMatchView({ recipes, onAddMissingToCart }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredRecipes = recipes.filter((r) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'quick') return parseInt(r.prepTime) <= 20;
    if (activeFilter === 'vegetarian') return r.category === 'vegetarian';
    if (activeFilter === 'expiring') return r.usesExpiring;
    return true;
  });

  return (
    <section className="space-y-6">
      <HeroBanner
        badgeText="התאמה בזמן אמת • AI"
        badgeIcon={<Sparkles className="w-3.5 h-3.5" />}
        title="מנוע התאמת מתכונים לפי מלאי קיים"
        subtitle="אלגוריתם ה-AI סרק את המצרכים במקרר ומצא 4 מתכונים אופטימליים לבישול מיידי ולניצול מוצרים פגי תוקף."
      />

      <RecipeFilterBar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        totalCount={recipes.length}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onAddMissingToCart={onAddMissingToCart}
          />
        ))}
      </div>
    </section>
  );
}
