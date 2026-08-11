const StatTile = ({ icon: Icon, label, value }) => (
  <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-center gap-4">
    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
      <Icon size={22} className="text-blue-900" />
    </div>
    <div>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  </div>
);

export default StatTile;
