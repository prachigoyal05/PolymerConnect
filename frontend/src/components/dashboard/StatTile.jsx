const TONES = {
  blue: "bg-blue-50 text-blue-900",
  orange: "bg-orange-50 text-orange-600",
  emerald: "bg-emerald-50 text-emerald-600",
  purple: "bg-purple-50 text-purple-600",
};

const StatTile = ({ icon: Icon, label, value, tone = "blue" }) => (
  <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-center gap-4 shadow-sm hover:shadow-md transition">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${TONES[tone] || TONES.blue}`}>
      <Icon size={22} />
    </div>
    <div className="min-w-0">
      <p className="text-2xl font-bold text-slate-900 truncate">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  </div>
);

export default StatTile;
