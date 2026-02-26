"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getTasks } from "@/lib/api";

export default function MyTasks() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const pageFromUrl = Number(searchParams.get("page")) || 1;

  const [tasks, setTasks] = useState<any[]>([]);
  const [next, setNext] = useState(null);
  const [previous, setPrevious] = useState(null);

  useEffect(() => {
    loadTasks(pageFromUrl);
  }, [pageFromUrl]);

  const loadTasks = async (pageNumber: number) => {
    const data = await getTasks(pageNumber);

    setTasks(data.results);
    setNext(data.next);
    setPrevious(data.previous);
  };

  const goToPage = (pageNumber: number) => {
    router.push(`/mytasks?page=${pageNumber}`);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">My Tasks</h1>

      <ul className="mt-4">
        {tasks.map((task) => (
          <li key={task.id} className="mt-2">
            {task.title}
          </li>
        ))}
      </ul>

      <div className="flex gap-4 mt-4">
        {previous && (
          <button
            onClick={() => goToPage(pageFromUrl - 1)}
            className="bg-gray-300 px-4 py-2"
          >
            Previous
          </button>
        )}

        {next && (
          <button
            onClick={() => goToPage(pageFromUrl + 1)}
            className="bg-gray-300 px-4 py-2"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}
