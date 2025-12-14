"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Calendar, CheckCircle, Clock, AlertCircle } from "lucide-react";

interface Task {
    id: number;
    title: string;
    description: string;
    status: string;
    priority: string;
    due_date: string;
    assigned_to: number | null;
    assignee_name: string | null;
    created_at: string;
}

interface User {
    id: number;
    name: string;
}

export default function TasksManagement() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        priority: "medium",
        due_date: "",
        assigned_to: "",
    });

    useEffect(() => {
        fetchTasks();
        fetchUsers();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await fetch("/api/admin/tasks");
            const data = await res.json();
            setTasks(data);
        } catch (error) {
            console.error("Error fetching tasks:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const res = await fetch("/api/admin/users");
            const data = await res.json();
            setUsers(data);
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch("/api/admin/tasks", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                fetchTasks();
                setShowForm(false);
                setFormData({
                    title: "",
                    description: "",
                    priority: "medium",
                    due_date: "",
                    assigned_to: "",
                });
            }
        } catch (error) {
            console.error("Error creating task:", error);
        }
    };

    const handleStatusChange = async (id: number, status: string) => {
        try {
            await fetch(`/api/admin/tasks/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status }),
            });
            fetchTasks();
        } catch (error) {
            console.error("Error updating status:", error);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Delete this task?")) return;
        try {
            await fetch(`/api/admin/tasks/${id}`, { method: "DELETE" });
            fetchTasks();
        } catch (error) {
            console.error("Error deleting task:", error);
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "high": return "text-red-600 bg-red-50 border-red-200";
            case "medium": return "text-orange-600 bg-orange-50 border-orange-200";
            case "low": return "text-blue-600 bg-blue-50 border-blue-200";
            default: return "text-gray-600 bg-gray-50 border-gray-200";
        }
    };

    if (loading) return <div className="p-8">Loading tasks...</div>;

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Tasks & To-Dos</h1>
                    <p className="text-gray-600">Manage team tasks and priorities</p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-[#a89080] text-white px-4 py-2 rounded-lg hover:bg-[#8f7a6d] flex items-center gap-2 transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    {showForm ? "Cancel" : "Add Task"}
                </button>
            </div>

            {showForm && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8 animate-in fade-in slide-in-from-top-4">
                    <h2 className="text-lg font-bold mb-4">Create New Task</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Title</label>
                            <input
                                type="text"
                                required
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#a89080] focus:border-transparent outline-none"
                                placeholder="e.g., Update Homepage Banner"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Priority</label>
                                <select
                                    value={formData.priority}
                                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#a89080] outline-none"
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Due Date</label>
                                <input
                                    type="date"
                                    value={formData.due_date}
                                    onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#a89080] outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Assign To</label>
                                <select
                                    value={formData.assigned_to}
                                    onChange={(e) => setFormData({ ...formData, assigned_to: e.target.value })}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#a89080] outline-none"
                                >
                                    <option value="">Unassigned</option>
                                    {users.map(user => (
                                        <option key={user.id} value={user.id}>{user.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Description</label>
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full px-3 py-2 border rounded-lg h-24 focus:ring-2 focus:ring-[#a89080] outline-none"
                                placeholder="Details about the task..."
                            />
                        </div>

                        <button
                            type="submit"
                            className="bg-[#a89080] text-white px-6 py-2 rounded-lg hover:bg-[#8f7a6d] font-medium"
                        >
                            Create Task
                        </button>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {["pending", "in_progress", "completed"].map((colStatus) => (
                    <div key={colStatus} className="bg-gray-50 rounded-xl p-4 min-h-[500px]">
                        <h3 className="font-bold text-gray-700 mb-4 capitalize flex items-center gap-2">
                            {colStatus === "pending" && <AlertCircle className="w-5 h-5 text-yellow-600" />}
                            {colStatus === "in_progress" && <Clock className="w-5 h-5 text-blue-600" />}
                            {colStatus === "completed" && <CheckCircle className="w-5 h-5 text-green-600" />}
                            {colStatus.replace("_", " ")}
                            <span className="text-gray-400 text-sm font-normal ml-auto">
                                {tasks.filter(t => t.status === colStatus).length}
                            </span>
                        </h3>

                        <div className="space-y-3">
                            {tasks
                                .filter(t => t.status === colStatus)
                                .map(task => (
                                    <div key={task.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow group">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className={`px-2 py-0.5 rounded text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                                                {task.priority}
                                            </span>
                                            <button
                                                onClick={() => handleDelete(task.id)}
                                                className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <h4 className="font-semibold text-gray-900 mb-1">{task.title}</h4>
                                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{task.description}</p>

                                        {task.assignee_name && (
                                            <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                                                <span className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center font-bold text-[10px]">
                                                    {task.assignee_name.charAt(0)}
                                                </span>
                                                {task.assignee_name}
                                            </div>
                                        )}

                                        <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-gray-50">
                                            {task.due_date && (
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="w-3 h-3" />
                                                    {new Date(task.due_date).toLocaleDateString()}
                                                </span>
                                            )}

                                            <select
                                                value={task.status}
                                                onChange={(e) => handleStatusChange(task.id, e.target.value)}
                                                className="ml-auto bg-gray-50 border border-gray-200 rounded px-1 py-0.5 outline-none hover:border-gray-300"
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="in_progress">In Progress</option>
                                                <option value="completed">Done</option>
                                            </select>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
