import { Todo } from "@/app/page";
import axios from "axios";
import { create } from "zustand";


const API_ENDPOINT = 'http://localhost:8000/api/todos'

interface TodoState{
    todos: Todo[]
    addTodo: (title: string, desc:string, due:string) => void
    getTodos: () => void
    deleteTodo: (id: number) => void
}
export const UseTodoStore = create<TodoState>((set) => ({
    todos: [],
    addTodo: async (title: string, desc: string, due:string) => {
        try{
            const todo  = await axios.post(`${API_ENDPOINT}/`, {
                title: title,
                desc: desc,
                due: due
            });
            console.log(todo.data)
            return todo.data;

        } catch(err){
            console.log(err)
            return err
        }
        
    },
    getTodos: async()=>{
        const response = await axios.get(API_ENDPOINT);
        set((state) => ({todos: response.data}))
        return response.data;
    },
    deleteTodo: async(id: any) => {
        try {
            const response = await axios.delete(`${API_ENDPOINT}/${id}`);
            return response.data;
        } catch (error) {
            return error;
            console.log(error)
        }

    }
}))