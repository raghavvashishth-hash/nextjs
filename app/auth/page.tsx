"use client";

import { useState, useEffect } from "react";
import { loginUser, registerUser } from "@/lib/api";
import { useRouter } from "next/navigation";
import { GoogleLogin } from "@react-oauth/google";

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);

/*     useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            router.push("/dashboard");
        }
    }, []); */

  const [form, setForm] = useState({
    username: "",
    password: "",
    age: "",
    phone: "",
    gender: "",
    address: "",
    captcha: "",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (isLogin) {
      const res = await loginUser(form);
      if (res.status=='Ok') {
        /* localStorage.setItem("token", res.access);
        localStorage.setItem("refresh", res.refresh); */
        router.push("/dashboard");
      }
    } else {
      await registerUser(form);
      setIsLogin(true);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">

      {/* LEFT IMAGE SECTION */}
      <div className="w-1/2 hidden md:flex items-center justify-center bg-blue-600 relative">
        <img
          src="/school.jpg"
          alt="Auth"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />

        <div className="absolute bottom-10 left-10 text-white">
          <h1 className="text-3xl font-bold">
            Lorem Ipsum is simply
          </h1>
          <p className="text-sm mt-2">
            Lorem Ipsum is simply
          </p>
        </div>
      </div>

      {/* RIGHT FORM SECTION */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-white">
        <div className="w-96">

          <h2 className="text-center text-lg mb-4">
            Welcome to lorem.!
          </h2>

          {/* Toggle Buttons */}
          <div className="flex mb-6 bg-teal-100 rounded-full overflow-hidden">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 text-sm ${
                isLogin
                  ? "bg-teal-500 text-white"
                  : "text-gray-600"
              }`}
            >
              Login
            </button>

            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 text-sm ${
                !isLogin
                  ? "bg-teal-500 text-white"
                  : "text-gray-600"
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              placeholder="User name"
              className="w-full border rounded-full px-4 py-2"
              onChange={(e) =>
                setForm({ ...form, username: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full border rounded-full px-4 py-2"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            {/* Extra fields only for Register */}
            {!isLogin && (
              <>
                <input
                  placeholder="Age"
                  className="w-full border rounded-full px-4 py-2"
                  onChange={(e) =>
                    setForm({ ...form, age: e.target.value })
                  }
                />

                <input
                  placeholder="Phone"
                  className="w-full border rounded-full px-4 py-2"
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                />

                <input
                  placeholder="Gender"
                  className="w-full border rounded-full px-4 py-2"
                  onChange={(e) =>
                    setForm({ ...form, gender: e.target.value })
                  }
                />

                <input
                  placeholder="Address"
                  className="w-full border rounded-full px-4 py-2"
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                />

                <input
                    placeholder="Captcha"
                    className="w-full border rounded-full px-4 py-2"
                    onChange={(e) =>
                      setForm({ ...form, captcha: e.target.value })
                  }
                />
              </>
            )}

            <button
              className="w-full bg-teal-500 text-white py-2 rounded-full"
            >
              {isLogin ? "Login" : "Register"}
            </button>
                    <GoogleLogin
                    onSuccess={async (credentialResponse) => {
                    const res = await fetch("http://localhost:8000/api/google/", {
                    method: "POST",
                    headers: {
                    "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({
                    token: credentialResponse.credential,
                    }),
                    });

                    const data = await res.json();

                    if (data.status=='Ok') {
/*                     localStorage.setItem("token", data.access);
                    localStorage.setItem("refresh", data.refresh); */
                    router.push("/dashboard");
                    }
                    }}
                    onError={() => {
                    console.log("Login Failed");
                    }}
                    />

          </form>
        </div>
      </div>
    </div>
  );
}
