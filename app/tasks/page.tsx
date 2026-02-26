"use client";
// app/public-tasks/page.tsx
import { useSearchParams } from "next/navigation";

async function getPublicTasks(page) {
  const res = await fetch(`http://localhost:8000/api/public-tasks/?page=${page}`, {
    cache: "no-store", // prevents caching during dev
  });

  if (!res.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return res.json();
}

export default async function PublicTasksPage() {
  const searchParams = useSearchParams();    
  const pageFromUrl = Number(searchParams.get("page")) || 1;        
  const data = await getPublicTasks(pageFromUrl);
  const tasks = data.results;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">
        Public Tasks
      </h1>

      <ul className="space-y-4">
        {tasks.map((task: any) => (
          <li
            key={task.id}
            className="border p-4 rounded shadow-sm"
          >
            <p className="font-semibold">
              {task.title}
            </p>

            <p className="text-sm text-gray-600">
              Status: {task.is_done ? "Done" : "Pending"}
            </p>

            <p className="text-sm text-gray-500">
              Created by: {task.user.username}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
