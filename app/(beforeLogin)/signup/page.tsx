"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    const supabase = createClient();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    const user = data.user;

    if (!user) {
      alert("회원가입에 실패했습니다.");
      return;
    }

    const { error: profileError } = await supabase.from("profiles").insert({
      id: user.id,
      name: name,
      email: email,
      created_at: new Date().toISOString(),
    });

    if (profileError) {
      console.error("프로필 생성 실패:", profileError);
      alert(`프로필 생성 실패: ${profileError.message}`);
      return;
    }

    console.log("회원가입한 유저:", data.user);
    console.log("프로필 생성 성공!");

    alert("회원가입 완료!");
    router.push("/login");
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-4">
      <div className="flex flex-col items-center gap-4 border border-gray-300 rounded-lg px-10 py-15 shadow-md">
        <h1 className="text-4xl font-extrabold mb-2">회원가입</h1>

        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-md font-bold text-gray-700">
            이름
          </label>
          <input
            type="text"
            placeholder="홍길동"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-300 rounded-md w-[270px] py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-md font-bold text-gray-700">
            사용할 이메일
          </label>
          <input
            type="email"
            placeholder="gilDong2@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-md w-[270px] py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-md font-bold text-gray-700">
            사용할 비밀번호
          </label>
          <input
            type="password"
            placeholder="비밀번호 입력"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 rounded-md w-[270px] py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleSignup}
          className="bg-red-400 text-white font-bold w-[270px] py-2 px-4 rounded-md hover:bg-red-500 hover:cursor-pointer transition-colors duration-300 mt-5"
        >
          회원가입
        </button>
      </div>
    </main>
  );
}
