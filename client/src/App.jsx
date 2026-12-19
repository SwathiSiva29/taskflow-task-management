
import { useEffect, useState } from "react";
import axios from "axios";
import {
  LayoutDashboard, ListTodo, Plus, Search, CheckCircle2,
  Clock, CircleAlert, Trash2, Pencil, X, Menu
} from "lucide-react";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    title: "", description: "", priority: "Medium",
    status: "Pending", dueDate: ""
  });

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API);
      setTasks(response.data);
    } catch (error) {
      console.error("Unable to load tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const resetForm = () => {
    setForm({
      title: "", description: "", priority: "Medium",
      status: "Pending", dueDate: ""
    });
    setEditingId(null);
    setShowForm(false);
  };

  const saveTask = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, dueDate: form.dueDate || null };
      if (editingId) {
        await axios.put(`${API}/${editingId}`, payload);
      } else {
        await axios.post(API, payload);
      }
      resetForm();
      fetchTasks();
    } catch (error) {
      alert(error.response?.data?.message || "Could not save task.");
    }
  };

  const editTask = (task) => {
    setForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : ""
    });
    setEditingId(task._id);
    setShowForm(true);
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      fetchTasks();
    } catch {
      alert("Could not delete task.");
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description || "").toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || task.status === filter;
    return matchesSearch && matchesFilter;
  });

  const completed = tasks.filter(t => t.status === "Completed").length;
  const pending = tasks.filter(t => t.status === "Pending").length;
  const progress = tasks.filter(t => t.status === "In Progress").length;

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand"><span className="brand-icon">T</span> TaskFlow</div>
        <p className="nav-heading">MENU</p>
        <div className="nav-item active"><LayoutDashboard size={19}/> Dashboard</div>
        <div className="nav-item"><ListTodo size={19}/> All Tasks</div>
        <div className="sidebar-bottom">Organize your work.<br/>Achieve your goals.</div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}><Menu/></button>
          <div><span className="topbar-label">WORKSPACE</span><h2>My Dashboard</h2></div>
          <button className="primary-button" onClick={() => { resetForm(); setShowForm(true); }}>
            <Plus size={18}/> Add Task
          </button>
        </header>

        <section className="welcome">
          <div>
            <h1>Welcome back! 👋</h1>
            <p>Here's what's happening with your tasks today.</p>
          </div>
          <div className="date-label">{new Date().toLocaleDateString()}</div>
        </section>

        <section className="stats-grid">
          <div className="stat-card"><div className="stat-top"><span>Total Tasks</span><ListTodo/></div><h2>{tasks.length}</h2><small>All your tasks</small></div>
          <div className="stat-card"><div className="stat-top"><span>Completed</span><CheckCircle2/></div><h2>{completed}</h2><small>Successfully finished</small></div>
          <div className="stat-card"><div className="stat-top"><span>In Progress</span><Clock/></div><h2>{progress}</h2><small>Currently working</small></div>
          <div className="stat-card"><div className="stat-top"><span>Pending</span><CircleAlert/></div><h2>{pending}</h2><small>Waiting to start</small></div>
        </section>

        <section className="tasks-section">
          <div className="section-header">
            <div><h2>My Tasks</h2><p>Manage and track your daily activities</p></div>
            <button className="primary-button" onClick={() => { resetForm(); setShowForm(true); }}><Plus size={18}/> New Task</button>
          </div>

          <div className="toolbar">
            <div className="search-box"><Search size={18}/><input placeholder="Search tasks..." value={search} onChange={e => setSearch(e.target.value)}/></div>
            <select value={filter} onChange={e => setFilter(e.target.value)}>
              <option>All</option><option>Pending</option><option>In Progress</option><option>Completed</option>
            </select>
          </div>

          {filteredTasks.length === 0 ? (
            <div className="empty-state"><ListTodo size={42}/><h3>No tasks found</h3><p>Add a new task to get started.</p></div>
          ) : (
            <div className="task-list">
              {filteredTasks.map(task => (
                <article className="task-card" key={task._id}>
                  <div className="task-main">
                    <div className="task-title-row">
                      <h3>{task.title}</h3>
                      <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                    </div>
                    <p>{task.description || "No description provided."}</p>
                    <div className="task-meta">
                      <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>{task.status}</span>
                      {task.dueDate && <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>}
                    </div>
                  </div>
                  <div className="task-actions">
                    <button title="Edit" onClick={() => editTask(task)}><Pencil size={17}/></button>
                    <button title="Delete" onClick={() => deleteTask(task._id)}><Trash2 size={17}/></button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {showForm && (
        <div className="modal-backdrop">
          <form className="task-form" onSubmit={saveTask}>
            <div className="form-heading"><h2>{editingId ? "Edit Task" : "Create New Task"}</h2><button type="button" onClick={resetForm}><X/></button></div>
            <label>Task Title *</label>
            <input required value={form.title} onChange={e => setForm({...form, title:e.target.value})} placeholder="Enter task title"/>
            <label>Description</label>
            <textarea value={form.description} onChange={e => setForm({...form, description:e.target.value})} placeholder="Describe your task"/>
            <div className="form-row">
              <div><label>Priority</label><select value={form.priority} onChange={e => setForm({...form, priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></div>
              <div><label>Status</label><select value={form.status} onChange={e => setForm({...form, status:e.target.value})}><option>Pending</option><option>In Progress</option><option>Completed</option></select></div>
            </div>
            <label>Due Date</label>
            <input type="date" value={form.dueDate} onChange={e => setForm({...form, dueDate:e.target.value})}/>
            <div className="form-actions"><button type="button" className="cancel-button" onClick={resetForm}>Cancel</button><button className="primary-button" type="submit">{editingId ? "Save Changes" : "Create Task"}</button></div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
