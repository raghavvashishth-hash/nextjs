"use client";

import { useState, useEffect } from "react";
import { registerUser } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
    const [form, setForm] = useState({
        username: "",
        password: "",
        age: "",
        phone: "",
        gender: "",
        address: "",
        captcha: "",
    });

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
        router.push("/dashboard");
        }
    }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const res = await registerUser(form);

    if (!res.error) {
      alert("Registered successfully!");
      router.push("/login");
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
        <input placeholder="Age" />
        <input placeholder="Phone" />
        <select>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
        </select>
        <input placeholder="Address" />
        <input placeholder="Enter captcha: 1234" />

        <button className="bg-blue-500 text-white p-2 w-full">
          Register
        </button>
      </form>
    </div>
  );
}
