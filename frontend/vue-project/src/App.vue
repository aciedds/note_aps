<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';

// Tipe data untuk sebuah catatan, harus cocok dengan backend
interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: string;
}

// Variabel reaktif untuk menyimpan daftar catatan dan input form
const notes = ref<Note[]>([]);
const newNoteTitle = ref('');
const newNoteContent = ref('');

// Alamat API kita (nanti akan diubah saat menggunakan Docker)
const API_URL = '/api/notes';

// Fungsi untuk mengambil semua catatan dari backend
const fetchNotes = async () => {
  try {
    const response = await axios.get(API_URL);
    notes.value = response.data;
  } catch (error) {
    console.error('Gagal mengambil catatan:', error);
  }
};

// Fungsi untuk menambah catatan baru
const addNote = async () => {
  if (!newNoteTitle.value.trim() || !newNoteContent.value.trim()) {
    alert('Judul dan isi tidak boleh kosong!');
    return;
  }
  try {
    const response = await axios.post(API_URL, {
      title: newNoteTitle.value,
      content: newNoteContent.value,
    });
    notes.value.push(response.data); // Tambahkan catatan baru ke daftar
    // Kosongkan form
    newNoteTitle.value = '';
    newNoteContent.value = '';
  } catch (error) {
    console.error('Gagal menambah catatan:', error);
  }
};

// Fungsi untuk menghapus catatan
const deleteNote = async (id: number) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    // Filter catatan, buang yang ID-nya cocok
    notes.value = notes.value.filter(note => note.id !== id);
  } catch (error) {
    console.error('Gagal menghapus catatan:', error);
  }
};

// Panggil fetchNotes() saat komponen pertama kali dimuat
onMounted(() => {
  fetchNotes();
});
</script>

<template>
  <div class="app-container">
    <header>
      <h1>📝 Aplikasi Catatanku</h1>
    </header>

    <main>
      <div class="note-form">
        <h2>Tambah Catatan Baru</h2>
        <input type="text" v-model="newNoteTitle" placeholder="Judul Catatan..." />
        <textarea v-model="newNoteContent" placeholder="Tulis catatanmu di sini..."></textarea>
        <button @click="addNote">Tambah</button>
      </div>

      <div class="notes-list">
        <h2>Daftar Catatan</h2>
        <div v-if="notes.length === 0" class="empty-state">
          <p>Belum ada catatan. Ayo buat satu!</p>
        </div>
        <ul>
          <li v-for="note in notes" :key="note.id">
            <h3>{{ note.title }}</h3>
            <p>{{ note.content }}</p>
            <button class="delete-btn" @click="deleteNote(note.id)">Hapus</button>
          </li>
        </ul>
      </div>
    </main>
  </div>
</template>

<style>
:root {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
  line-height: 1.5;
  font-weight: 400;
  color-scheme: light dark;
  color: rgba(255, 255, 255, 0.87);
  background-color: #242424;
}

.app-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

header h1 {
  text-align: center;
  color: #646cff;
}

main {
  display: flex;
  gap: 2rem;
}

.note-form, .notes-list {
  width: 50%;
}

.note-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

input, textarea {
  width: 100%;
  padding: 0.8rem;
  border-radius: 8px;
  border: 1px solid transparent;
  background-color: #1a1a1a;
  font-size: 1em;
}

textarea {
  min-height: 100px;
  resize: vertical;
}

button {
  border-radius: 8px;
  border: 1px solid transparent;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  background-color: #1a1a1a;
  cursor: pointer;
  transition: border-color 0.25s;
}
button:hover {
  border-color: #646cff;
}

.notes-list ul {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.notes-list li {
  background-color: #1a1a1a;
  padding: 1.5rem;
  border-radius: 8px;
  border: 1px solid #444;
  position: relative;
}

.delete-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: #ff4d4d;
  color: white;
  border: none;
  padding: 0.3em 0.6em;
}
.delete-btn:hover {
    background-color: #cc0000;
    border-color: transparent;
}

.empty-state {
  text-align: center;
  padding: 2rem;
  background-color: #1a1a1a;
  border-radius: 8px;
}
</style>