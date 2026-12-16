import React from 'react';
import { Trophy, Tag, ArrowLeft } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import StatusTag from '../components/StatusTag';

function PriceSummaryBox({ totalPrice, promotionsCount, packageNote, availability, availabilityOk, isCheapest }) {
  return (
    <div className="bg-slate-50 p-4 rounded-2xl space-y-2.5 mb-5 border border-slate-100">
      <div className="flex justify-between text-sm">
        <span className="text-slate-600 font-medium">מחיר סל קניות כולל:</span>
        <span className={`${isCheapest ? 'font-black' : 'font-bold'} text-slate-900 text-base`}>
          {totalPrice}
        </span>
      </div>

      {promotionsCount && (
        <div className="flex justify-between text-xs text-emerald-700 font-bold">
          <span>מבצעים תקפים בסל זה:</span>
          <span>{promotionsCount}</span>
        </div>
      )}

      {packageNote && (
        <div className="flex justify-between text-xs text-amber-800 font-bold">
          <span>הערת אריזות:</span>
          <span>{packageNote}</span>
        </div>
      )}

      <div className="flex justify-between text-xs text-slate-600">
        <span>זמינות מוצרים:</span>
        <span className={`font-bold ${availabilityOk ? 'text-emerald-600' : 'text-amber-600'}`}>
          {availability}
        </span>
      </div>
    </div>
  );
}

function PriceDiffAlert({ priceDifference, highlightedDeals }) {
  if (highlightedDeals && highlightedDeals.length > 0) {
    return (
      <div className="text-xs space-y-1.5 text-slate-700 bg-emerald-50/50 p-3 rounded-xl border border-emerald-100">
        <p className="font-bold text-emerald-900">מבצעים בולטים בסל שלך:</p>
        {highlightedDeals.map((deal, idx) => (
          <p key={idx} className="flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-[#FFBA18]" />
            <span>{deal}</span>
          </p>
        ))}
      </div>
    );
  }

  return (
    <div className="text-xs space-y-1 text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
      <p className="font-bold text-slate-800">הפרש מול הסל הזול ביותר:</p>
      <p className="text-[#DB5B23] font-bold">{priceDifference}</p>
    </div>
  );
}

function SupermarketCard({ storeData, onSelectStore }) {
  return (
    <div
      className={`bg-white rounded-3xl p-6 relative flex flex-col justify-between transition ${
        storeData.isCheapest
          ? 'border-2 border-[#8DB654] shadow-md'
          : 'border border-slate-200 shadow-sm hover:shadow-md'
      }`}
    >
      {storeData.isCheapest && (
        <StatusTag
          label="הסל הזול ביותר!"
          variant="solidSuccess"
          icon={<Trophy className="w-3.5 h-3.5 text-amber-300" />}
          className="absolute top-4 left-4 text-xs px-3.5 py-1"
        />
      )}

      <div>
        <div className="flex items-center gap-4 mb-5">
          <div
            className={`w-14 h-14 rounded-2xl font-black text-xl flex items-center justify-center border shrink-0 ${storeData.logoStyle}`}
          >
            {storeData.shortName}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-xl">{storeData.name}</h3>
            <p className="text-xs text-slate-500">{storeData.branch}</p>
          </div>
        </div>

        <PriceSummaryBox
          totalPrice={storeData.totalPrice}
          promotionsCount={storeData.promotionsCount}
          packageNote={storeData.packageNote}
          availability={storeData.availability}
          availabilityOk={storeData.availabilityOk}
          isCheapest={storeData.isCheapest}
        />

        <PriceDiffAlert
          priceDifference={storeData.priceDifference}
          highlightedDeals={storeData.highlightedDeals}
        />
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs text-slate-400">{storeData.updatedAt}</span>
        <button
          onClick={() => onSelectStore(storeData.name)}
          className={`px-6 py-2.5 rounded-xl text-xs transition inline-flex items-center gap-1.5 ${
            storeData.isCheapest
              ? 'bg-[#8DB654] text-white font-extrabold hover:bg-[#7a9f48] shadow'
              : 'bg-slate-100 text-slate-700 font-bold hover:bg-slate-200'
          }`}
        >
          <span>לבחירת רשת זו</span>
          {storeData.isCheapest && <ArrowLeft className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
}

export default function PriceComparisonView({ stores, totalCount, onSelectStore }) {
  return (
    <section className="space-y-6">
      <HeroBanner
        badgeText="אלגוריתם השוואת סלים אזורי"
        title="תוצאות השוואת מחירי הסל המלא ברשתות המזון"
        subtitle={`חישוב העלות הכוללת של ${totalCount} המוצרים שברשימת הקניות עבור סניפים קרובים לאזור מגוריך (תל אביב / מרכז).`}
        maxSavings="48.20 ₪"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stores.map((store) => (
          <SupermarketCard
            key={store.id}
            storeData={store}
            onSelectStore={onSelectStore}
          />
        ))}
      </div>
    </section>
  );
}
