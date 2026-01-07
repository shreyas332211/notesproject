// Initialize notes from LocalStorage
let notesData = JSON.parse(localStorage.getItem('my_notes_data')) || [];
let currentEditId = null;

// DOM Element Selectors
const noteInput = document.getElementById('noteText');
const saveBtn = document.getElementById('saveNoteBtn');
const displayArea = document.getElementById('notesDisplay');
const alertBox = document.getElementById('alertBox');
const charDisplay = document.getElementById('charCount');

// Function: Update UI and LocalStorage
function updateApp() {
    localStorage.setItem('my_notes_data', JSON.stringify(notesData));
    renderNotes();
}

// Function: Display all notes
function renderNotes() {
    displayArea.innerHTML = "";
    
    notesData.forEach((note, index) => {
        const card = document.createElement('div');
        card.className = 'note-card';
        card.innerHTML = `
            <div class="note-content">${note}</div>
            <div class="card-btns">
                <button class="btn-sm btn-edit" onclick="editNote(${index})">Edit</button>
                <button class="btn-sm btn-delete" onclick="deleteNote(${index})">Delete</button>
            </div>
        `;
        displayArea.appendChild(card);
    });
}

// Event: Save or Update Note
saveBtn.addEventListener('click', () => {
    const content = noteInput.value.trim();

    // Mandatory Feature: Error Handling
    if (!content) {
        alertBox.classList.remove('hidden');
        setTimeout(() => alertBox.classList.add('hidden'), 3000);
        return;
    }

    if (currentEditId !== null) {
        // Edit existing
        notesData[currentEditId] = content;
        currentEditId = null;
        saveBtn.innerText = "Save Note";
    } else {
        // Add new
        notesData.push(content);
    }

    noteInput.value = "";
    charDisplay.innerText = "0 characters";
    updateApp();
});

// Event: Track character count
noteInput.addEventListener('input', () => {
    charDisplay.innerText = `${noteInput.value.length} characters`;
});

// Global Function: Delete Note
window.deleteNote = (index) => {
    if (confirm("Delete this note?")) {
        notesData.splice(index, 1);
        updateApp();
    }
};

// Global Function: Edit Note
window.editNote = (index) => {
    noteInput.value = notesData[index];
    currentEditId = index;
    saveBtn.innerText = "Update Note";
    charDisplay.innerText = `${noteInput.value.length} characters`;
    noteInput.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Initial Render on load
renderNotes();