"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const supabase = createClient();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    console.log("로그인한 유저:", data.user);

    alert("로그인 성공!");
    router.push("/");
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-4">
      <div className="flex flex-col items-center gap-4 border border-gray-300 rounded-lg px-10 py-15 shadow-md">
        <h1 className="text-4xl font-extrabold mb-2">로그인</h1>

        <input
          type="email"
          placeholder="이메일"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-gray-300 rounded-md w-[270px] py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-300 rounded-md w-[270px] py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleLogin}
          className="bg-red-400 text-white font-bold w-[270px] py-2 px-4 rounded-md hover:bg-red-500 hover:cursor-pointer transition-colors duration-300 mt-5"
        >
          로그인
        </button>
        <p className="text-sm mt-2">
          계정이 없으신가요?{" "}
          <a href="/signup" className="text-blue-500 hover:underline">
            회원가입
          </a>
        </p>
      </div>
    </main>
  );
}
