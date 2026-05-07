"use client";
import CreateTaskModal from "@/components/CreateTaskModal";
import Profile from "@/components/Profile";
import Task, { TaskProp } from "@/components/Task";
import { taskInfo } from "@/data/mocks";
import api from "@/lib/axios";
import { Play, Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import SideBarLayout from "@/components/SideBarLayout";

function HomePage() {
  const [onFocus, setOnFocus] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const [tasks, setTasks] = useState<TaskProp[] | null>(null);

  const fetchTasks = async () => {
    api
      .get("/tasks")
      .then((response: { data: TaskProp[] }) => {
        setTasks(response.data);
      })
      .catch((error: unknown) => {
        console.error("Error fetching tasks:", error);
      });
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <SideBarLayout>
      <div className="grid grid-cols-1 xl:grid-cols-6 gap-10 relative w-full">
        <div className="relative order-2 xl:order-1 xl:col-span-4">
          <h1 className="text-3xl text-zinc-500">Hello friend!</h1>
          <p className="text-5xl mt-2 font-semibold leading-tighter">
            You&apos;ve got <br /> 6 tasks today 👋
          </p>
          <div className="flex gap-3 mt-10 w-full border border-zinc-100 rounded-2xl py-5 px-6 bg-zinc-100">
            <Search
              onClick={() => setOnFocus(true)}
              className="cursor-pointer"
            />
            <input
              type="text"
              placeholder="Search something..."
              onFocus={() => setOnFocus(true)} // arreglar
              className="outline-none w-full"
            />
          </div>
          <div className="mt-15">
            <h2 className="text-5xl font-semibold mb-3">My Tasks</h2>
            {tasks && tasks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {tasks?.map((task, i) => (
                  <Task
                    key={`${task.id}-${task.name}`}
                    id={task.id}
                    name={task.name}
                    description={task.description}
                    completed={task.completed}
                    onDelete={fetchTasks}
                  />
                ))}
              </div>
            ) : (
              <p className="text-zinc-400">No tasks found</p>
            )}
          </div>
        </div>

        <div className="order-1 xl:order-2 xl:col-span-2 flex flex-col gap-5 w-full ">
          <Profile />
          <div className="flex justify-between items-center mt-2 border border-zinc-100 shadow-xl rounded-2xl p-3 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex flex-col gap-1 p-5">
              <span className="font-semibold">Project time tracker</span>
              <span className="text-zinc-400">You can start today</span>
            </div>
            <Play className="bg-yellow-400 p-4 rounded-2xl w-15 h-15 cursor-pointer" />
          </div>
          <div className="mt-5">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-medium text-zinc-500">
                  May 1, 2026
                </span>
                <h2 className="text-5xl font-semibold">Today</h2>
              </div>
              <button
                onClick={() => setOpenModal(true)}
                className="flex items-center gap-1 bg-black text-white px-7 py-5 rounded-2xl hover:bg-yellow-400 cursor-pointer hover:text-black transition-colors duration-300"
              >
                <Plus />
                <span>Add Task</span>
              </button>
            </div>
          </div>
        </div>
        <CreateTaskModal
          isOpen={openModal}
          onClose={() => setOpenModal(false)}
          fetchTasks={fetchTasks}
        />
      </div>
    </SideBarLayout>
  );
}

export default HomePage;
