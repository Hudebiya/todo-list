import { supabase } from "./supabase.js";

async function addTask() {
    const taskText = document.getElementById("taskInput").value;
    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase
        .from('todos')
        .insert([{ task: taskText, user_id: user.id }]);

    if (!error) {
        fetchTasks(); 
    }
}

async function fetchTasks() {
    const { data: todos, error } = await supabase
        .from('todos')
        .select('*');

    if (!error) {
        renderTodos(todos);
    }
}