const STORAGE_KEY = "quick-notes-content";

const input = document.getElementById("noteInput");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");
const savedNote = document.getElementById("savedNote");

function renderSavedNote() {
  const value = localStorage.getItem(STORAGE_KEY);
  savedNote.textContent = value && value.trim() ? value : "Henüz kayıt yok.";
}

saveBtn.addEventListener("click", () => {
  localStorage.setItem(STORAGE_KEY, input.value);
  renderSavedNote();
});

clearBtn.addEventListener("click", () => {
  input.value = "";
  localStorage.removeItem(STORAGE_KEY);
  renderSavedNote();
});

window.addEventListener("load", () => {
  input.value = localStorage.getItem(STORAGE_KEY) || "";
  renderSavedNote();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch((err) => {
      console.warn("Service Worker kayıt hatası:", err);
    });
  }
});
