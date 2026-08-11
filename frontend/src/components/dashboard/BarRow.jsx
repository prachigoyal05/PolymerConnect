const BarRow = ({ label, value, maxValue, colorClass = "bg-blue-600" }) => {
  const pct = maxValue > 0 ? Math.max((value / maxValue) * 100, 4) : 0;

  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-1.5">
        <span className="text-slate-700 font-medium">{label}</span>
        <span className="text-slate-900 font-semibold">{value}</span>
      </div>
      <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
        <div
          className={`h-full rounded-full ${colorClass} transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

export default BarRow;
