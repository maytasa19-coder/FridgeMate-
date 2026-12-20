import React, { useState } from 'react';
import { CheckCircle2, Camera } from 'lucide-react';
import Navbar from './components/Navbar';
import HomeView from './views/HomeView';
import InventoryView from './views/InventoryView';
import RecipeMatchView from './views/RecipeMatchView';
import ShoppingListView from './views/ShoppingListView';
import PriceComparisonView from './views/PriceComparisonView';
import {
  initialUser,
  initialStats,
  initialMembers,
  initialInventory,
  initialRecipes,
  initialShoppingCategories,
  initialStores,
} from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [inventory, setInventory] = useState(initialInventory);
  const [shoppingCategories, setShoppingCategories] = useState(initialShoppingCategories);
  const [preferences, setPreferences] = useState({
    expiryAlerts: true,
    kosher: 'כשר רגיל',
    preferredChains: '4 רשתות נבחרו',
  });

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [scanModalOpen, setScanModalOpen] = useState(false);
  const [newItemForm, setNewItemForm] = useState({ name: '', location: 'מקרר', unit: 'יחידות' });
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2600);
  };

  // Calculate total shopping list items
  const totalShoppingCount = shoppingCategories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  // Inventory actions
  const handleAdjustQuantity = (id, delta) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
      )
    );
  };

  const handleSaveNewInventoryItem = (e) => {
    e.preventDefault();
    if (!newItemForm.name.trim()) return;
    const newItem = {
      id: Date.now(),
      name: newItemForm.name.trim(),
      location: newItemForm.location,
      subLocation: `${newItemForm.location} (נוסף ידנית)`,
      quantity: 1,
      unit: newItemForm.unit,
      emoji: '🥗',
      iconBg: 'bg-emerald-50 border-emerald-100',
      statusLabel: 'חדש במלאי',
      statusVariant: 'success',
    };
    setInventory([newItem, ...inventory]);
    setNewItemForm({ name: '', location: 'מקרר', unit: 'יחידות' });
    setAddModalOpen(false);
    showToast('המוצר נוסף בהצלחה למלאי הביתי!');
  };

  // Shopping list actions
  const handleAddShoppingItem = (itemName, isRecipeItem = false, note = 'נוסף ידנית') => {
    setShoppingCategories((prev) =>
      prev.map((cat, idx) =>
        idx === 0
          ? {
              ...cat,
              items: [
                {
                  id: Date.now() + Math.random(),
                  name: itemName,
                  note,
                  isRecipeItem,
                  checked: false,
                },
                ...cat.items,
              ],
            }
          : cat
      )
    );
  };

  const handleAddMissingFromRecipe = (items) => {
    items.forEach((item) => handleAddShoppingItem(item, true, 'עבור מתכון'));
    showToast('המוצרים החסרים הוספו בהצלחה לרשימת הקניות!');
  };

  const handleToggleShoppingItem = (itemId) => {
    setShoppingCategories((prev) =>
      prev.map((cat) => ({
        ...cat,
        items: cat.items.map((item) =>
          item.id === itemId ? { ...item, checked: !item.checked } : item
        ),
      }))
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Navbar
        activeTab={activeTab}
        onTabChange={(tab) => { if (isLoggedIn) setActiveTab(tab); }}
        shoppingListCount={totalShoppingCount}
        isLoggedIn={isLoggedIn}
        onAuthToggle={() => {
          setIsLoggedIn((previous) => !previous);
          setActiveTab('home');
        }}
        user={initialUser}
      />

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex-grow">
        <main className="w-full space-y-8">
          {!isLoggedIn && (
            <section className="bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-4">
              <h2 className="text-2xl font-bold">ברוכים הבאים ל-FridgeMate</h2>
              <p className="text-slate-500">התחברו כדי להיכנס לאזור האישי.</p>
              <button type="button" onClick={() => setIsLoggedIn(true)} className="bg-[#8DB654] text-white font-bold px-6 py-3 rounded-xl">התחברות</button>
            </section>
          )}
          {isLoggedIn && activeTab === 'home' && (
            <HomeView
              user={initialUser}
              stats={initialStats}
              members={initialMembers}
              preferences={preferences}
              onToggleNotifications={() =>
                setPreferences((p) => ({ ...p, expiryAlerts: !p.expiryAlerts }))
              }
              onNavigate={setActiveTab}
              inventoryCount={inventory.length}
              shoppingListCount={totalShoppingCount}
            />
          )}

          {isLoggedIn && activeTab === 'pantry' && (
            <InventoryView
              items={inventory}
              onAdjustQuantity={handleAdjustQuantity}
              onOpenAddModal={() => setAddModalOpen(true)}
              onOpenScanModal={() => setScanModalOpen(true)}
              onNavigateRecipes={() => setActiveTab('recipes')}
            />
          )}

          {isLoggedIn && activeTab === 'recipes' && (
            <RecipeMatchView
              recipes={initialRecipes}
              onAddMissingToCart={handleAddMissingFromRecipe}
            />
          )}

          {isLoggedIn && activeTab === 'cart' && (
            <ShoppingListView
              categories={shoppingCategories}
              totalCount={totalShoppingCount}
              onAddItem={(name) => {
                handleAddShoppingItem(name);
                showToast('מוצר חדש נוסף לרשימה');
              }}
              onToggleItem={handleToggleShoppingItem}
              onNavigateComparison={() => setActiveTab('comparison')}
            />
          )}

          {isLoggedIn && activeTab === 'comparison' && (
            <PriceComparisonView
              stores={initialStores}
              totalCount={totalShoppingCount}
              onSelectStore={(storeName) => showToast(`נבחרה רשת: ${storeName}`)}
            />
          )}
        </main>
      </div>

      {/* Add Item Modal */}
      {addModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveNewInventoryItem}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5"
          >
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-black text-slate-900 text-lg">הוספת מצרך חדש למזווה הביתי</h3>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-2xl"
              >
                &times;
              </button>
            </div>
            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">שם המוצר/המצרך</label>
                <input
                  type="text"
                  required
                  value={newItemForm.name}
                  onChange={(e) => setNewItemForm({ ...newItemForm, name: e.target.value })}
                  placeholder="למשל: גבינה לבנה 5% תנובה"
                  className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:border-[#8DB654] bg-slate-50"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-1">מיקום אחסון בבית</label>
                <select
                  value={newItemForm.location}
                  onChange={(e) => setNewItemForm({ ...newItemForm, location: e.target.value })}
                  className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:border-[#8DB654] bg-slate-50"
                >
                  <option value="מקרר">מקרר</option>
                  <option value="מזווה">מזווה</option>
                  <option value="מקפיא">מקפיא</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-1">תאריך תפוגה משוער</label>
                <input
                  type="date"
                  className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:border-[#8DB654] bg-slate-50"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-[#8DB654] text-white font-bold rounded-2xl text-xs hover:bg-[#7a9f48] transition shadow"
            >
              שמור מוצר במלאי
            </button>
          </form>
        </div>
      )}

      {/* Scan Receipt Modal */}
      {scanModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 text-center">
            <div className="w-20 h-20 rounded-full bg-[#E2F0BD] text-[#8DB654] flex items-center justify-center mx-auto shadow">
              <Camera className="w-9 h-9" />
            </div>
            <h3 className="font-black text-slate-900 text-lg">סריקת קבלה או מדף במקרר</h3>
            <p className="text-xs text-slate-500">
              העלה צילום של הקבלה מהסופר או צלם את המדף במקרר. האלגוריתם יפענח את המוצרים ויעדכן את ה-Pantry.
            </p>
            <div className="border-2 border-dashed border-slate-300 p-8 rounded-2xl bg-slate-50 text-slate-400 hover:bg-slate-100 transition cursor-pointer">
              גרור תמונת קבלה לכאן או לחץ לבחירת קובץ
            </div>
            <button
              onClick={() => setScanModalOpen(false)}
              className="w-full py-3 bg-slate-100 text-slate-700 font-bold rounded-2xl text-xs hover:bg-slate-200 transition"
            >
              סגור
            </button>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-5 py-3 rounded-2xl shadow-xl transition duration-300 z-50 flex items-center gap-3">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span className="font-bold">{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
