<template>
<div>
 <!-- Konten Utama -->
    <section class="hero">
      <h1 class="hero-title">
        Selamat datang di <span class="highlight">Penyedia Bahan Ajar UT</span>
      </h1>
      <p class="hero-subtitle">
        Materi lengkap, mudah dipahami, dan interaktif untuk mendukung belajar kamu.
      </p>

      <!-- Contoh interaktivitas -->
      <button @click="stock">
        Stok bahan ajar
      </button>
       <button @click="tracking">
        Tracking DO
      </button>
    </section>
  </div>

</template>

<script setup>
import { ref } from 'vue'

import { useRouter } from 'vue-router'

const router = useRouter()

function stock() {
  router.push('/stock')
}
function tracking() {
  router.push('/tracking')
}
</script>

<style>
body {
  margin: 0;
  font-family: 'Poppins', sans-serif;
  background: #f0f4f8;
  color: #333;
}

header {
  background: #005bb5;
  color: white;
  padding: 16px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 6px rgba(0,0,0,0.2);
}

.logo {
  font-size: 24px;
  font-weight: 700;
}

.menu a {
  color: white;
  text-decoration: none;
  margin-left: 25px;
  font-weight: 500;
  transition: all 0.3s;
}

.menu a:hover {
  color: #ffd700;
}

.hero {
  text-align: center;
  max-width: 900px;
  margin: 80px auto;
  padding: 40px 20px;
  background: linear-gradient(135deg, #e0f7fa, #b2ebf2);
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.hero-title {
  font-size: 3rem;
  margin-bottom: 20px;
  line-height: 1.2;
  animation: fadeInDown 1s ease forwards;
}

.hero-subtitle {
  font-size: 1.25rem;
  margin-bottom: 30px;
  color: #00796b;
  animation: fadeInUp 1s ease 0.5s forwards;
  opacity: 0;
}

.highlight {
  color: #ff5722;
  background: linear-gradient(90deg, #ffe0b2, #ffccbc);
  padding: 0 10px;
  border-radius: 5px;
}

button {
  padding: 12px 28px;
  font-size: 16px;
  color: white;
  background-color: #005bb5;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s, background 0.3s;
  margin:10px;
}

button:hover {
  background-color: #004494;
  transform: scale(1.05);
}

/* Animations */
@keyframes fadeInDown {
  0% { opacity: 0; transform: translateY(-50px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUp {
  0% { opacity: 0; transform: translateY(50px); }
  100% { opacity: 1; transform: translateY(0); }
}
</style>


