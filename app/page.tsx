
"use client";
import { UseTodoStore } from "@/lib/TodoStore"
import { useEffect, useState } from "react"

export interface Todo{
  id: number
  title: string 
  desc:string 
  due:string 
}
export type Todos = Todo[];

export default function Home() {

  const todos: Todos = UseTodoStore((state) => state.todos);
  const getTodos = UseTodoStore((state) => state.getTodos);
  const deleteTodo = UseTodoStore((state) => state.deleteTodo)
  const [title, setTitle] = useState<string>("");
  const [desc, setDesc] = useState<string>("");
  const [due, setDue] = useState<string>("");
  const addTodo = UseTodoStore((state) => state.addTodo)


  useEffect(()=>{
    getTodos();
  },[getTodos, todos])
  const formatted = (rawDate: any) =>  {
  const date = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
}).format(new Date(rawDate))
return date;
}
  return (
    <div>
      <nav className="flex flex-row justify-center items-center relative bg-[url('/lush.jpg')] bg-cover bg-center text-white h-30 mt-1 mx-2">
      <div className="absolute inset-0 bg-black/50 w-full flex items-center justify-center " />
        <h1 className="text-4xl font-bold relative z-10">TODO APP</h1>
      </nav>

      {/* Body */}
      <div className="flex flex-col items-center w-full  justify-center mt-3">
        
      <div className="flex flex-row gap-1 self-center justify-center items-center w-full">
        <button className="w-32 h-12 bg-green-800 hover:bg-green-700 px-4 text-white">Today</button>
        <button className="w-32 h-12 bg-green-800 hover:bg-green-700 px-4 text-white">Pending</button>
        <button className="w-32 h-12 bg-green-800 hover:bg-green-700 px-4 text-white">Overview</button>
      </div>
{/* Tasks */}
        <div className="flex flex-row mt-24 justify-between items-center w-full  px-24">
          <h1 className="text-2xl font-bold">Tasks</h1>
          <button 
          className="w-32 h-12 bg-green-800 hover:bg-green-700 px-4 text-white"
          onClick={() => document.getElementById("modal").showModal()}
          >Add task</button>
        </div>
        <dialog id="modal" className="modal">
          <div className="modal-action">
                <form method="dialog">
                  <div className="flex flex-col gap-3">
                  <label className="label" >Title: </label>
                  <input 
                  onChange={ (e) => setTitle(e.target.value)}
                  className="input" type="text"></input>
                  <label className="label" >Description: </label>
                  <input 
                  onChange={ (e) => setDesc(e.target.value)}
                  className="input" type="text"></input>
                  <label className="label" >Due: </label>
                  <input
                  onChange={ (e) => setDue(e.target.value)} 
                  className="input" type="datetime-local"></input>

                  </div>
                  {/* if there is a button in form, it will close the modal */}
                  <div className="mt-5 flex flex-row justify-between">
                    <button className="btn">Close</button>
                    <button
                    onClick={() => {
                      addTodo(title, desc, due);
                    }} 
                    className="btn btn-success">Submit</button>
                  </div>
                </form>
              </div>
        </dialog>
        {/* Task content */}
        <div className="w-full px-4 mt-8">
            <div className="flex flex-row justify-start gap-36 text-white items-center bg-green-800/50 w-full h-20 px-20">
              <h1>Id</h1>
              <h1>Title</h1>
              <p>Description</p>
              <p>Due date</p>
            </div>
          {todos.map((e,i) => (
            <div key={e.id} className="flex flex-row gap-4 justify-between text-white items-center bg-green-800/50 w-full h-20 px-20">
              <h1>{i + 1})</h1>
              <h1>{e.title}</h1>
              <p>{e.desc}</p>
              <p>{formatted(e.due)}</p>
              <button 
              className="p-2 bg-white/50 hover:bg-white/40 rounded-full"
              onClick={() => deleteTodo(e.id)}
              >❌</button>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  )
}
