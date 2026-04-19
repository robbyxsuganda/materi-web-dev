# Refactoring Exercise

## Refactor Component 
Latihan ini bertujuan untuk refactoring komponen Vue.js yang sudah dibuat menggunakan Option API menjadi Composition API.

Aplikasi dalam file ini adalah sebuah aplikasi yang menunjukkan jam secara realtime. Kita menggunakan lifecycle created untuk membuat timer dan beforeUnmount untuk menghapus timer.

## Step by step
1. Gunakan `ref` atau `reactive` untuk mengganti state data `timerId` dan `date` pada komponen App.vue
2. Gunakan `<script setup>` untuk mengganti state `created` pada komponen App.vue
3. Gunakan hooks `onBeforeMount` untuk mengganti hooks `beforeMount` pada komponen App.vue
