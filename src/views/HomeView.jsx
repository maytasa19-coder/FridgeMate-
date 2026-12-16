import React from 'react';
import {
  Pencil,
  Wallet,
  PieChart,
  Utensils,
  UserPlus,
  ArrowLeft,
  Archive,
  ListChecks,
  Scale,
} from 'lucide-react';

function UserProfileHeader({ user, onNavigate }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-5 text-center sm:text-right">
        <div className="w-20 h-20 rounded-2xl bg-[#E2F0BD] border-2 border-[#8DB654] text-[#8DB654] text-3xl font-black flex items-center justify-center shrink-0 shadow">
          {user.initials}
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-900">שלום, {user.name}! ברוך הבא ל-FridgeMate</h2>
          <p className="text-xs text-slate-500 mt-1">{user.fullBio}</p>
          <span className="inline-block mt-2 text-xs bg-[#E2F0BD] text-emerald-900 px-3 py-1 rounded-full font-bold border border-[#8DB654]/30">
            {user.plan}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => onNavigate('pantry')}
          className="px-4 py-2.5 bg-[#8DB654] text-white rounded-xl text-xs font-bold hover:bg-[#7a9f48] transition shadow-sm flex items-center gap-1.5"
        >
          <span>למלאי הביתי</span>
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>
        <button className="px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition flex items-center gap-1.5">
          <Pencil className="w-3.5 h-3.5 text-[#DB5B23]" />
          <span>עריכת פרטי חשבון</span>
        </button>
      </div>
    </div>
  );
}

function StatCard({ value, label, icon, colorTheme }) {
  const themeMap = {
    green: {
      box: 'bg-emerald-50 text-[#8DB654] border-emerald-100',
      text: 'text-[#8DB654]',
      Icon: Wallet,
    },
    amber: {
      box: 'bg-amber-50 text-[#FFBA18] border-amber-100',
      text: 'text-[#FFBA18]',
      Icon: PieChart,
    },
    orange: {
      box: 'bg-orange-50 text-[#DB5B23] border-orange-100',
      text: 'text-[#DB5B23]',
      Icon: Utensils,
    },
  };

  const current = themeMap[colorTheme] || themeMap.green;
  const IconComp = current.Icon;

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${current.box}`}>
        <IconComp className="w-6 h-6" />
      </div>
      <div>
        <p className="text-xs font-bold text-slate-500">{label}</p>
        <p className={`text-2xl font-black mt-0.5 ${current.text}`}>{value}</p>
      </div>
    </div>
  );
}

function StatsSummaryRow({ stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {stats.map((stat) => (
        <StatCard key={stat.id} {...stat} />
      ))}
    </div>
  );
}

function HouseholdMemberRow({ member }) {
  return (
    <div className="py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-full font-bold text-sm flex items-center justify-center shadow-sm ${member.avatarColor}`}>
          {member.initials}
        </div>
        <div>
          <p className="text-sm font-bold text-slate-900">{member.name}</p>
          <p className="text-xs text-slate-400">{member.role}</p>
        </div>
      </div>
      <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-bold border border-emerald-200">
        {member.status}
      </span>
    </div>
  );
}

function HouseholdManagementSection({ householdTitle, members }) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-bold text-slate-900 text-lg">{householdTitle}</h3>
          <p className="text-xs text-slate-500">רשימת הקניות והמזווה מסתנכרנים באופן מיידי בניידים של דניאל ונועה.</p>
        </div>
        <button className="px-4 py-2 bg-[#E2F0BD] text-emerald-900 rounded-xl text-xs font-bold hover:bg-[#d2e6a3] transition flex items-center gap-1.5">
          <UserPlus className="w-3.5 h-3.5" />
          <span>הזמן שותף נוסף</span>
        </button>
      </div>

      <div className="divide-y divide-slate-100">
        {members.map((member) => (
          <HouseholdMemberRow key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}

function PreferencesSection({ preferences, onToggleNotifications }) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
      <h3 className="font-bold text-slate-900 text-lg mb-2">הגדרות תזונה והעדפות קנייה</h3>

      <div className="flex items-center justify-between py-2 border-b border-slate-100">
        <span className="text-xs font-bold text-slate-700">התראות פוג תוקף מיידיות לדפדפן</span>
        <input
          type="checkbox"
          checked={preferences.expiryAlerts}
          onChange={onToggleNotifications}
          className="w-5 h-5 rounded text-[#8DB654] focus:ring-[#8DB654] cursor-pointer"
        />
      </div>
      <div className="flex items-center justify-between py-2 border-b border-slate-100">
        <span className="text-xs font-bold text-slate-700">העדפות כשרות בסל</span>
        <span className="text-xs text-slate-500 font-bold">{preferences.kosher}</span>
      </div>
      <div className="flex items-center justify-between py-2">
        <span className="text-xs font-bold text-slate-700">סניפים מועדפים באזור</span>
        <span className="text-xs text-[#8DB654] font-bold">{preferences.preferredChains}</span>
      </div>
    </div>
  );
}

export default function HomeView({
  user,
  stats,
  members,
  preferences,
  onToggleNotifications,
  onNavigate,
  inventoryCount,
  shoppingListCount,
}) {
  const quickLinks = [
    {
      id: 'pantry',
      title: 'המלאי הביתי',
      desc: `${inventoryCount} מצרכים במזווה • 3 דורשים שימוש מיידי`,
      icon: Archive,
    },
    {
      id: 'recipes',
      title: 'התאמת מתכונים',
      desc: '4 מתכונים מותאמים למצרכים שבבית',
      icon: Utensils,
    },
    {
      id: 'cart',
      title: 'רשימת קניות',
      desc: `${shoppingListCount} מוצרים ממתינים לקנייה משותפת`,
      icon: ListChecks,
    },
    {
      id: 'comparison',
      title: 'השוואת מחירי סל',
      desc: 'רמי לוי הכי זול השבוע: 184.50 ₪',
      icon: Scale,
    },
  ];

  return (
    <section className="space-y-6">
      <UserProfileHeader user={user} onNavigate={onNavigate} />

      <StatsSummaryRow stats={stats} />

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickLinks.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              onClick={() => onNavigate(card.id)}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-[#8DB654] hover:shadow-md transition text-right flex flex-col justify-between gap-3 group"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#E2F0BD]/60 text-[#8DB654] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-[#8DB654] transition" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{card.title}</h4>
                <p className="text-xs text-slate-500 mt-1">{card.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      <HouseholdManagementSection householdTitle={user.householdTitle} members={members} />

      <PreferencesSection
        preferences={preferences}
        onToggleNotifications={onToggleNotifications}
      />
    </section>
  );
}
