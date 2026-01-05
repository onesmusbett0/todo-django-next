

export default function Home() {
  const todos = [
    {id:1, title:"Homework", desc:"Finish doing my homework", due:"12th Dec 2025"},
    {id:2, title:"Dinner", desc:"I need to cook dinner for the kids", due:"12th Dec 2025"}
  ]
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
          <button className="w-32 h-12 bg-green-800 hover:bg-green-700 px-4 text-white">Add task</button>
        </div>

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
              <p>{e.due}</p>
              <button className="p-2 bg-white/50 hover:bg-white/40 rounded-full">❌</button>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  )
}
