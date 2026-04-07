const API = "https://smart-notes-backend-85h4.onrender.com/notes";

async function getNotes() {
    const res = await fetch(API);
    const data = await res.json();

    const list = document.getElementById("notesList");
    list.innerHTML = "";

    data.forEach(note => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${note.text}
            <button onclick="deleteNote('${note._id}')">Delete</button>
            <button onclick="editNote('${note._id}', '${note.text}')">Edit</button>
        `;
        list.appendChild(li);
    });
}

async function addNote() {
    const input = document.getElementById("noteInput");
    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input.value })
    });
    input.value = "";
    getNotes();
}

async function deleteNote(id) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    getNotes();
}

async function editNote(id, oldText) {
    const newText = prompt("Edit your note:", oldText);
    if (newText) {
        await fetch(`${API}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: newText })
        });
        getNotes();
    }
}

getNotes();
