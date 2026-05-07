import api from "@/lib/axios";
import { useState } from "react";

type CreateTaskModalProps = {
  isOpen: boolean;
  onClose: () => void;
  fetchTasks: () => void;
};
function CreateTaskModal({ isOpen, onClose, fetchTasks }: CreateTaskModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleCreateTask = async () => {
  const newTask = {
    name,
    description,
    completed: false,
  };

  try {
    const response = await api.post("/tasks", newTask);

    console.log("Task Created:", response.data);

    await fetchTasks(); 
    onClose();
    setName("");
    setDescription("");

  } catch (error) {
    console.error("Error creating task:", error);
  }
};
  return (
    <div className={`fixed inset-0 bg-black/20 z-50 bg-opacity-50 flex items-center justify-center transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`} onClick={onClose}>
      <div className="bg-white rounded-2xl px-7 py-9 w-[400px] relative" onClick={(e) => e.stopPropagation()}>
        <h1 className="text-2xl font-semibold mb-5">Create New Task</h1>
        <input 
          type="text" 
          placeholder="Task Name" 
          className="w-full mb-4 p-3 border border-zinc-300 rounded-lg outline-none" 
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea 
          placeholder="Task Description" 
          className="w-full mb-4 p-3 border border-zinc-300 rounded-lg outline-none resize-none h-24"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
        <button 
          className="bg-yellow-400 text-black px-5 py-3 rounded-lg hover:bg-black hover:text-white transition-colors duration-300 cursor-pointer"
          onClick={handleCreateTask}
        >
          Create Task
        </button>
      </div>
    </div>
  )
}

export default CreateTaskModal