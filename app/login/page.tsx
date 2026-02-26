"use client";

import { useState, useEffect } from "react";
import { loginUser } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
        router.push("/dashboard");
        }
    }, []);
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const res = await loginUser(form);

    if (res.access) {
        localStorage.setItem("token", res.access);
        localStorage.setItem("refresh", res.refresh);
        router.push("/dashboard");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          placeholder="Username"
          className="border p-2"
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button className="bg-green-500 text-white p-2 w-full">
          Login
        </button>
      </form>
    </div>
  );
}
