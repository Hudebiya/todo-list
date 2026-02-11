import { supabase } from "./supabase.js"; 

async function register(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const password = document.getElementById("password").value;
    const cpassword = document.getElementById("cpassword").value;

    if (password !== cpassword) {
        alert("Passwords do not match!");
        return;
    }

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            data: { 
                full_name: name,
                phone: phone
            }
        }
    });

    if (error) {
        alert("Error: " + error.message);
    } else {
        alert("Signup successful! Please check your email for confirmation.");
        if (data.user) window.location.href = "dashboard.html";
    }
}

async function login(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPass").value; 

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
    });

    if (error) {
        alert("Login failed: " + error.message);
    } else {
        alert("Login successful!");
        window.location.href = "dashboard.html";
    }
}

async function logout() {
    const { error } = await supabase.auth.signOut();
    if (!error) {
        alert("Logged Out Successfully.");
        window.location.href = "index.html";
    }
}


window.register = register;
window.login = login;
window.logout = logout;