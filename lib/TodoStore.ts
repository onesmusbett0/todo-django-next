import axios from "axios";
import { create } from "zustand";


const API_ENDPOINT = 'http://localhost/8000/api/todos'

export const UseTodoStore = create((set) => ({
    todos: [],
    addTodo: async (title: string, desc: string, due:string) => {
        const todo  = await axios.post(API_ENDPOINT, {
            title: title,
            desc: desc,
            due: due
        });
        return todo.data;
    },
    getTodos: async()=>{
        const response = await axios.get(API_ENDPOINT);
        return response.data;
    },
    deleteData: async(id: any) => {
        const reposnse =  await axios.delete(API_ENDPOINT);
    }
}))