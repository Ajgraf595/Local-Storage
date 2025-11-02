document.addEventListener("DOMContentLoaded", function () {
	const noteContainer = document.getElementById("note-container");
	const newNoteButton = document.getElementById("new-note-button");
	const colorForm = document.getElementById("color-form");
	const colorInput = document.getElementById("color-input");
  
	// --- storage helpers (tiny + simple) ---
	const STORAGE_KEYS = {
	  notes: "notes",
	  color: "noteColor",
	  counter: "noteIdCounter",
	};
  
	function loadNotes() {
	  try {
		return JSON.parse(localStorage.getItem(STORAGE_KEYS.notes)) || [];
	  } catch {
		return [];
	  }
	}
	function saveNotes(notes) {
	  localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
	}
	function loadColor() {
	  return localStorage.getItem(STORAGE_KEYS.color) || "";
	}
	function saveColor(color) {
	  localStorage.setItem(STORAGE_KEYS.color, color);
	}
	function loadCounter() {
	  const raw = localStorage.getItem(STORAGE_KEYS.counter);
	  return raw === null ? 0 : Number(raw) || 0;
	}
	function saveCounter(n) {
	  localStorage.setItem(STORAGE_KEYS.counter, String(n));
	}
  
	// TODO: Load the note color from the local storage.
	let noteColor = loadColor(); // Stores the selected note color from the form.
  
	// TODO: Load the note ID counter from the local storage.
	let noteIdCounter = loadCounter(); // Counter for assigning unique IDs to new notes.
  
	// TODO: Load the notes from the local storage.
	const savedNotes = loadNotes();
  
	// --- render helpers ---
	function renderOneNote(id, content) {
	  const note = document.createElement("textarea");
	  note.setAttribute("data-note-id", String(id)); // Step: store note id
	  note.value = content;                           // Step: set content
	  note.className = "note";                        // Step: css class
	  if (noteColor) note.style.backgroundColor = noteColor; // Step: apply color if any
	  noteContainer.appendChild(note);
	}
  
	function renderAllNotes(notes) {
	  for (const n of notes) {
		renderOneNote(n.id, n.content);
	  }
	}
  
	// Step: initial render of saved notes
	renderAllNotes(savedNotes);
  
	// If we already have a color saved, apply it to current notes (optional UX nicety)
	if (noteColor) {
	  const notesEls = document.querySelectorAll(".note");
	  notesEls.forEach((el) => (el.style.backgroundColor = noteColor));
	}
  
	function addNewNote() {
	  // Step: create new note model
	  const id = noteIdCounter;
	  const content = `Note ${id}`;
  
	  // Step: render new note
	  renderOneNote(id, content);
  
	  // Step: update model in storage
	  const now = loadNotes();
	  now.push({ id, content });
	  saveNotes(now);
  
	  // Step: bump counter and save
	  noteIdCounter++;
	  saveCounter(noteIdCounter);
	}
  
	colorForm.addEventListener("submit", function (event) {
	  event.preventDefault(); // Prevents the default form submission.
  
	  const newColor = colorInput.value.trim(); // Removes whitespaces.
	  if (!newColor) return;
  
	  // Step: apply to all existing notes
	  const notes = document.querySelectorAll(".note");
	  for (const note of notes) {
		note.style.backgroundColor = newColor;
	  }
  
	  colorInput.value = ""; // Clears the color input field after form submission.
	  noteColor = newColor;  // Updates the stored note color with the new selection.
  
	  
	  // TODO: Update the note color in the local storage.
	  saveColor(noteColor);
	});
  
	newNoteButton.addEventListener("click", function () {
	  addNewNote();
	});
  
	document.addEventListener("dblclick", function (event) {
	  const target = event.target;
	  if (target && target.classList && target.classList.contains("note")) {
		const idStr = target.getAttribute("data-note-id");
		const id = Number(idStr);
  
		target.remove(); // Removes the clicked note from the DOM.
  
		// TODO: Delete the note from the saved notes in the local storage.
		const current = loadNotes().filter((n) => n.id !== id);
		saveNotes(current);
	  }
	});
  
	// Capture blur so text edits are saved when focus leaves a textarea
	noteContainer.addEventListener(
	  "blur",
	  function (event) {
		const target = event.target;
		if (target && target.classList && target.classList.contains("note")) {
		  const idStr = target.getAttribute("data-note-id");
		  const id = Number(idStr);
		  const newContent = target.value;
  
		  // TODO: Update the note from the saved notes in the local storage.
		  const list = loadNotes();
		  const idx = list.findIndex((n) => n.id === id);
		  if (idx !== -1) {
			list[idx] = { id, content: newContent };
			saveNotes(list);
		  }
		}
	  },
	  true // useCapture so blur is caught (since blur doesn't bubble)
	);
  


	window.addEventListener("keydown", function (event) {
	  /* Ignores key presses made for color and note content inputs. */
	  if (event.target.id === "color-input" || event.target.type === "textarea") {
		return;
	  }
  
	  /* Adds a new note when the "n" key is pressed. */
	  if (event.key === "n" || event.key === "N") {
		addNewNote(); // Adds a new note.
	  }
	});
  });
  