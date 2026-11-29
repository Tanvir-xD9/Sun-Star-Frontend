const StatCard = ({ title, value, icon, color, onClick }) => {
  return (
    <div
      className="bg-white dark:bg-slate-800 rounded-xl shadow p-5 cursor-pointer"
      onClick={onClick}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500">{title}</p>

          <h2 className="text-3xl font-bold mt-2">{value}</h2>
        </div>

        <div className={`text-4xl ${color}`}>{icon}</div>
      </div>
    </div>
  );
};

export default StatCard;
