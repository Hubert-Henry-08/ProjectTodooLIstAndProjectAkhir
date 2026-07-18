// Daftar semua tugas beserta tombol filternya
import { useState } from "react";
import TodoItem from "./TodoItem";

export default function TodoList({ tasks, onUpdateTask, onDeleteTask, onToggleStatus }) {

  console.log("tasks =", tasks);
  console.log("typeof =", typeof tasks);
  console.log("isArray =", Array.isArray(tasks));

  if (!Array.isArray(tasks)) {
    return (
      <div>
        <pre>{JSON.stringify(tasks, null, 2)}</pre>
      </div>
    );
  }

  const [filter, setFilter] = useState("all");


  // Data filter biar kodenya gak berulang-ulang
  const filterOptions = [
    { id: "all", label: "Semua", emptyMsg: "Belum ada tugas yang ditambahkan." },
    { id: "active", label: "Belum Selesai", emptyMsg: "Tidak ada tugas yang belum selesai." },
    { id: "completed", label: "Selesai", emptyMsg: "Tidak ada tugas yang selesai." }
  ];

  // Saring tugas sesuai filter aktif
  const filteredTasks = tasks.filter((task) => 
    filter === "all" ? true : task.status === (filter === "active" ? "0" : "1")
  );

  const totalTasks = filteredTasks.length;
  const completedTasks = filteredTasks.filter((task) => task.status === "1").length;
  const progressValue = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="todo-list-container">
      <div className="list-header">
        <div>
          <span className="list-title">Daftar Tugas</span>
          <p className="task-summary">{totalTasks} tugas · {completedTasks} selesai · {totalTasks - completedTasks} belum selesai</p>
        </div>

        <div className="filters">
          {filterOptions.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`filter-btn ${filter === f.id ? "active" : ""}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progressValue}%` }} />
      </div>

      <ul className="todo-list">
        {filteredTasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
            onToggleStatus={onToggleStatus}
          />
        ))}

        {filteredTasks.length === 0 && (
          <div className="empty-state">
            {filterOptions.find(f => f.id === filter).emptyMsg}
          </div>
        )}
      </ul>
    </div>
  );
}
