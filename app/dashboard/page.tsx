"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getUserDetails, logoutUser, getTasks, createTask, toggleTask } from "@/lib/api";


export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [next, setNext] = useState(null);
  const [previous, setPrevious] = useState(null);
  const [title, setTitle] = useState("");


  useEffect(() => {
/*     const token = localStorage.getItem("token");
    if (!token) {
      router.push("/auth");
    } */

    const fetchUser = async () => {
      try {
        const data = await getUserDetails();
        setUser(data);
      } catch (err) {
        handleLogout();
        console.log(err);
      }
    };

    fetchUser();

    const loadTasks = async (pageNumber = 1) => {
      const data = await getTasks(pageNumber);

      setTasks(data.results);
      setNext(data.next);
      setPrevious(data.previous);
      setPage(pageNumber);
    };


    loadTasks();
  }, []);

    const loadTasks = async (pageNumber = 1) => {
      const data = await getTasks(pageNumber);

      setTasks(data.results);
      setNext(data.next);
      setPrevious(data.previous);
      setPage(pageNumber);
    };

const handleCreate = async () => {
  await createTask({ title });
  setTitle("");
  const updated = await getTasks();
  setTasks(updated.results);
};

const handleToggle = async (task: any) => {
  await toggleTask(task.id, !task.is_done);
  const updated = await getTasks();
  setTasks(updated.results);
};  

const handleLogout = async () => {
  try {
    await logoutUser();
  } catch (err) {
    console.log("Logout error", err);
  }

  localStorage.removeItem("token");
  localStorage.removeItem("refresh");

  router.replace("/auth");
};

 const openTasks = () => {
    router.push("/mytasks");
  };


    if (!user) return <p>Loading...</p>;

    return (
        <div className="p-6">
        <h1>Welcome {user.username}</h1>

        <p>Age: {user.profile.age}</p>
        <p>Phone: {user.profile.phone}</p>
        <p>Gender: {user.profile.gender}</p>
        <p>Address: {user.profile.address}</p>

<h2 className="mt-6 text-lg font-bold">My Tasks</h2>

<input
  value={title}
  onChange={(e) => setTitle(e.target.value)}
  placeholder="New task"
  className="border p-2"
/>

      <button onClick={handleCreate} className="bg-blue-500 text-white p-2 ml-2">
        Add
      </button>

      <ul className="mt-4">
        {tasks.map((task) => (
          <li key={task.id} className="flex justify-between mt-2">
            <span
              className={task.is_done ? "line-through" : ""}
            >
              {task.title}
            </span>
            <button
              onClick={() => handleToggle(task)}
              className="bg-gray-300 px-2"
            >
              {task.is_done ? "Undo" : "Done"}
            </button>
          </li>
        ))}
      <div className="flex gap-4 mt-4">
        {previous && (
          <button
            onClick={() => loadTasks(page - 1)}
            className="bg-gray-300 px-4 py-2"
          >
            Previous
          </button>
        )}

        {next && (
          <button
            onClick={() => loadTasks(page + 1)}
            className="bg-gray-300 px-4 py-2"
          >
            Next
          </button>
        )}
        </div>

      </ul>


        <button
        onClick={handleLogout}
        className="mt-4 bg-red-500 text-white p-2"
      >
        Logout
      </button>
      
               <button
        onClick={openTasks}
        className="mt-4 bg-red-500 text-white p-2"
      >
        Show My Tasks
      </button>
        </div>
    );
}