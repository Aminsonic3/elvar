"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { RadioGroupChoiceCard } from "../Radioform";


const API_URL = "https://practice.amirm.me";
type Todo = {
  id: number;
  title:string;
  
  
};

const ProfilePage = () => {
  const router = useRouter();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [user, setUser] = useState<{ username: string } | null>(null);
  const [title, setTitle] = useState("");
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    const getUser = async () => {
      const res = await fetch(`${API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        console.log(data);
        setUser(data);
        const todosRes = await fetch(`${API_URL}/me/todos`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const todosData = await todosRes.json();
        setTodos(todosData.data);
      } else {
        localStorage.removeItem("token");
        router.push("/login");
      }
    };
    getUser();
  }, [router]);
  const handleLogout = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/auth/logout`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    localStorage.removeItem("token");
    router.push("/login");
  };
  const handleAddTodo = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/me/todos`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body:JSON.stringify({title:title}),
    });
    if(res.ok){
      const newTodo : Todo = await res.json();
      setTodos([...todos,newTodo]);
      setTitle("");
    }
  };

  if (!user) {
    return <p className="text-center mt-5">Loading...</p>;
  }
  return (
    <div className="flex flex-col items-center mt-6">
      <h1 className="text-4xl font-bold">Hello {user.username} </h1>
      <RadioGroupChoiceCard></RadioGroupChoiceCard>
      <div className=" flex flex-row gap-5">
        <input className="border-2 border-amber-600 bg-purple-800 px-3 py-2 text-yellow-300" type="text" placeholder="Enter new task ... " value={title} onChange={(e) => setTitle(e.target.value)} />
        <button className="border-2 border-amber-600 bg-blue-800 px-4 py-2 text-amber-100"  onClick={handleAddTodo}> Add</button>
      </div>
      <ul>
        {todos.map((todo) => 
        <li key={todo.id}>
         {todo.title}

        </li>
        )}
      </ul>
      <button
        className=" mt-3 border-2 border-black backdrop-blur-3xl bg-red-500 px-4 py-2 rounded-3xl font-semibold hover:cursor-pointer"
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
};

export default ProfilePage;
