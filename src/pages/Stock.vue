<template>

  <div class="stock-page">
    <h1 class="title">Stok Bahan Ajar UT</h1>
    <p class="subtitle">Berikut daftar bahan ajar yang tersedia saat ini.</p>

  <div class="min-h-screen flex items-center justify-center bg-gray-100 p-6">
<div class="w-full max-w-sm">
<label class="block mb-2 text-center text-lg font-semibold text-gray-700">Pilih Upbjj</label>


<div
class="relative"
@animationend="onAnimEnd"
>
<select
v-model="selected"
@change="triggerPulse"
class="w-full appearance-none p-3 rounded-2xl shadow-md border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300 transition-transform transform"
:class="{ 'pulse': isPulsing }"
>
<option disabled value="">-- Pilih --</option>
<option v-for="item in items" :key="item" :value="item">{{ item }}</option>
</select>


<!-- custom arrow -->

</div>


<transition name="fade-slide" mode="out-in">
<div v-if="selected" key="selected" class="mt-4 text-center text-lg font-semibold text-gray-700">
Anda memilih: <span class="text-blue-600">{{ selected }}</span>
</div>
</transition>
</div>
</div>

    <div class="stock-list">
      <div 
        class="stock-card" 
        v-for="item in stockItems" 
        :key="item.kode"
        @click="selectItem(item)"
      >
        <h2 class="stock-name">{{ item.kode }}</h2>
        <p class="stock-desc">{{ item.judul }}</p>
        <span :class="statusClass(item)" class="stock-qty"> Jumlah: {{ item.qty }}</span>

    
      </div>
    </div>
    <button class="back-btn" @click="$router.push('/')">Kembali ke Beranda</button>

    <!-- Detail Stock -->
    <div v-if="selectedItem" class="stock-detail">
      <h2>Detail Bahan Ajar</h2>
      <p><strong>Kode:</strong> {{ selectedItem.kode }}</p>
      <p><strong>Judul:</strong> {{ selectedItem.judul }}</p>
      <p><strong>Kategori:</strong> {{ selectedItem.kategori }}</p>
      <p><strong>upbjj:</strong> {{ selectedItem.upbjj }}</p>
      <p><strong>Lokasi rak:</strong> {{ selectedItem.lokasiRak }}</p>
      <p><strong>Harga:</strong> {{ selectedItem.harga }}</p>
      <p><strong>Jumlah:</strong> {{ selectedItem.qty }}</p>
      <p><strong>Catatan:</strong> {{ selectedItem.catatanHTML }}</p>
      <button class="edit-btn" @click="editItem(selectedItem)">Edit Data</button>
      <button class="close-btn" @click="selectedItem = null">Tutup</button>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import stokDiolah from '../logic/stock.js'

// Ambil data hasil olahan dari stock.js
const stockItems = ref(stokDiolah.stokDiolah)
const selectedItem = ref(null)

// Fungsi memilih item
const selectItem = (item) => {
  selectedItem.value = item
}

// Fungsi edit (contoh, nanti bisa dikembangkan sesuai kebutuhan)
const editItem = (item) => {
  alert(`Edit data: ${item.kode} - ${item.judul}`)
}


 const statusClass = (item) => {
      return {
        'stock-aman': item.status === 'Aman',
        'stock-menipis': item.status === 'Menipis',
        'stock-habis': item.status === 'Habis'
      };
    };
  


//selection
const items = ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"]
const selected = ref('')
const isPulsing = ref(false)


function triggerPulse () {
// add pulse class (used for CSS animation)
isPulsing.value = false
// next tick to re-trigger animation
requestAnimationFrame(() => {
isPulsing.value = true
})
}


function onAnimEnd (e) {
if (e.animationName === 'pulseKey') isPulsing.value = false
}

//

console.log(stockItems.value)
</script>

<style>
body {
  font-family: 'Poppins', sans-serif;
  background: #eef2f5;
  margin: 0;
}
.stock-page {
  max-width: 1000px;
  margin: 60px auto;
  padding: 20px;
  text-align: center;
}
.title {
  font-size: 2.5rem;
  color: #005bb5;
  margin-bottom: 10px;
  animation: fadeInDown 1s ease forwards;
}
.subtitle {
  font-size: 1.2rem;
  color: #333;
  margin-bottom: 40px;
  animation: fadeInUp 1s ease 0.5s forwards;
  opacity: 0;
}
/* Stock list grid */
.stock-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}
.stock-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}
.stock-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px rgba(0,0,0,0.2);
}
.stock-name {
  font-size: 1.2rem;
  font-weight: 600;
  color: #005bb5;
  margin-bottom: 10px;
}
.stock-desc {
  font-size: 0.95rem;
  color: #555;
  margin-bottom: 15px;
}
.stock-qty {
  display: inline-block;
  font-size: 0.9rem;
  font-weight: 500;
  background: #e0f7fa;
  color: #00796b;
  padding: 5px 10px;
  border-radius: 6px;
}


.stock-menipis {
  background-color: #fff3cd; /* kuning/orange */
}
.stock-habis {
  background-color: #f8d7da; /* merah */
}


/* Back button */
.back-btn {
  padding: 12px 28px;
  font-size: 16px;
  color: white;
  background-color: #005bb5;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s, background 0.3s;
}
.back-btn:hover {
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


@keyframes pulseKey {
0% { transform: scale(1); }
40% { transform: scale(1.06); }
100% { transform: scale(1); }
}
.pulse {
animation: pulseKey 340ms ease-in-out;
}


.fade-slide-enter-active, .fade-slide-leave-active {
transition: all 320ms ease;
}
.fade-slide-enter-from {
opacity: 0; transform: translateY(8px);
}
.fade-slide-enter-to {
opacity: 1; transform: translateY(0);
}
.fade-slide-leave-from {
opacity: 1; transform: translateY(0);
}
.fade-slide-leave-to {
opacity: 0; transform: translateY(8px);
}

select{margin-bottom:10px;}
</style>
