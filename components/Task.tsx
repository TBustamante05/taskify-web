import api from "@/lib/axios";
import { CheckCircle, EllipsisVertical, Trash } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export type TaskProp = {
  id: number;
  name: string;
  description: string;
  completed: boolean;
  onDelete: () => void;
};

function Task({ id, completed, description, name, onDelete }: TaskProp) {
  const [showDelete, setShowDelete] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShowDelete(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [containerRef]);

  const handleDelete = async () => {
    api
      .delete(`/tasks/${id}`)
      .then(() => {
        console.log("Task deleted successfully");
        onDelete();
      })
      .catch((error) => {
        console.error("Error deleting task:", error);
      });
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col gap-1 p-6 border border-zinc-100 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 ${completed ? "bg-black text-white" : "bg-white text-black"} cursor-pointer`}
    >
      <div className="flex justify-between items-center">
        <div className="flex gap-3 ">
          <h1 className="text-xl font-semibold mb-2">{name}</h1>
          {completed && <CheckCircle className="text-yellow-300" />}
        </div>
        <EllipsisVertical
          className={`cursor-pointer ${showDelete ? "" : "pointer-event-none"}`}
          onClick={(e) => {
            e.stopPropagation();
            setShowDelete(!showDelete);
          }}
        />
        {showDelete && (
          <div
            className="flex gap-1 absolute top-15 right-5 bg-white border border-zinc-200 rounded-lg p-2 shadow-lg hover:bg-zinc-100"
            onClick={handleDelete}
          >
            <Trash className="cursor-pointer w-4 h-4 text-red-500 " />
            <span className="text-sm text-red-500 cursor-pointer">Delete</span>
          </div>
        )}
      </div>
      <p className="text-zinc-400 mb-5">{description}</p>
      <div className="flex justify-between items-center">
        <span className="text-lg font-semibold">Progress</span>
        <span className="text-sm text-yellow-500 font-semibold">0%</span>
      </div>
      <div
        className={`w-full ${completed ? "bg-zinc-400" : "bg-yellow-100"} rounded-full h-2 mt-1`}
      >
        <div
          className={`${completed ? "bg-white" : "bg-yellow-300"} h-2 rounded-full`}
          style={{ width: "0%" }}
        ></div>
      </div>
    </div>
  );
}

export default Task;
