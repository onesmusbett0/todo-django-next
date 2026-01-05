

export default function Home() {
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
        
      </div>
    </div>
  )
}
