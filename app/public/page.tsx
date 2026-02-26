"use client";
import { useEffect, useState } from "react";
import { getPublicData } from "@/lib/api";
import { useSearchParams } from "next/navigation";

export default function PublicPage() {
    const searchParams = useSearchParams();
    const [tasks, setTasks] = useState<any[]>([]);
    const pageFromUrl = Number(searchParams.get("page")) || 1;
        useEffect(() => {
            const loadTasks = async ( ) => {
                const data = await getPublicData(pageFromUrl);
                setTasks(data.results);
            };
        loadTasks();
    }, [pageFromUrl]);
    return (<div><ul className="mt-4">
        {tasks.map((task) => (
            <li key={task.id} className="flex justify-between mt-2">
            <span
                className={task.is_done ? "line-through" : ""}
            >
                {task.title}
            </span>
            </li>
        ))}</ul></div>);
}