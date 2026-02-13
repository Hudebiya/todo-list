import supabase from "./supabase.js";

import { supabase } from "./supabase.js";

// --- 1. Logout Function (Fix) ---
const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (!error) {
        alert("Logged Out!");
        window.location.href = "index.html";
    } else {
        alert(error.message);
    }
};

// --- 2. Fetch Tasks (Display) ---
async function fetchTasks() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        window.location.href = "index.html";
        return;
    }

    const { data: todos, error } = await supabase
        .from('todos')
        .select('*')
        .eq('user_id', user.id)
        .order('id', { ascending: false });

    const list = document.getElementById('todoList');
    list.innerHTML = "";

    if (todos) {
        todos.forEach(todo => {
            list.innerHTML += `
                <li>
                    <span class="task-text">${todo.task}</span>
                    <div class="actions">
                        <button class="btn-edit" onclick="handleEdit(${todo.id}, '${todo.task}')">Edit</button>
                        <button class="btn-delete" onclick="handleDelete(${todo.id})">Delete</button>
                    </div>
                </li>
            `;
        });
    }
}

// --- 3. Add Task ---
const addTodo = async () => {
    const input = document.getElementById('todoInput');
    const taskValue = input.value.trim();
    if (!taskValue) return;

    const { data: { user } } = await supabase.auth.getUser();
    const { error } = await supabase.from('todos').insert([{ task: taskValue, user_id: user.id }]);

    if (!error) {
        input.value = "";
        fetchTasks();
    }
};

// --- 4. Global Window Mapping (Yahan masla tha) ---
// In lines ki wajah se HTML ke buttons JS ko dhoond payenge
window.handleDelete = async (id) => {
    const { error } = await supabase.from('todos').delete().eq('id', id);
    if (!error) fetchTasks();
};

window.handleEdit = async (id, oldTask) => {
    const newTask = prompt("Update Task:", oldTask);
    if (newTask) {
        const { error } = await supabase.from('todos').update({ task: newTask }).eq('id', id);
        if (!error) fetchTasks();
    }
};

window.addTodo = addTodo;
window.logout = logout;

// --- 5. Initial Load ---
fetchTasks();