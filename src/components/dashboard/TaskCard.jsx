
const TaskCard = ({ title, description, priority, status, dueDate }) => {

  const priorityStyle = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

      <div className="flex justify-between items-start gap-3">

        <h3 className="text-lg font-semibold text-slate-800">
          {title}
        </h3>

        <span className={`text-xs px-3 py-1 rounded-full ${priorityStyle[priority] || "bg-slate-100 text-slate-700"}`}>
          {priority}
        </span>

      </div>

      <p className="text-sm text-slate-500 mt-3">
        {description}
      </p>

      <div className="flex justify-between items-center mt-5">

        <span className="text-sm font-medium text-blue-600">
          {status}
        </span>

        <span className="text-xs text-slate-400">
          Due: {dueDate}
        </span>

      </div>

    </div>
  );
};

export default TaskCard;
