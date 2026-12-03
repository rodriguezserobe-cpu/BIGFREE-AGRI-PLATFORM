function StatCard({ title, value, description, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[#718078]">{title}</p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#17251E]">
            {value}
          </h2>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}
        >
          <Icon size={23} />
        </div>
      </div>

      {description && (
        <p className="mt-4 text-xs text-[#718078]">{description}</p>
      )}
    </div>
  );
}

export default StatCard;
