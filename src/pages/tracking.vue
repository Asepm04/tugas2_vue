<template>
  <div class="form-container">
    <div class="card">
      <h2>Form Data</h2>

      <!-- INPUT -->
      <div class="field">
        <label>Nama Lengkap</label>
        <input
          v-model="nama"
          type="text"
          placeholder="Masukkan nama"
        />
      </div>
      <div class="field">
        <label>Nim</label>
        <input
          v-model="nim"
          type="text"
          placeholder="Masukkan nim"
        />
      </div>

      <!-- SELECT 1 -->
      <div class="field">
        <label>Pilih Upbjj</label>
        <select v-model="kelas">
          <option disabled value="">-- Pilih --</option>
          <option v-for="k in upbjj" :key="k" :value="k">{{ k }}</option>
        </select>
      </div>

      <!-- SELECT 2 -->
      <div class="field">
        <label>Paket</label>
        <select v-model="jurusan">
          <option disabled value="">-- Pilih --</option>
          <option v-for="j in paket" :key="j" :value="j">{{ j }}</option>
        </select>
      </div>

      <!-- SELECT 3 -->
      <div class="field">
        <label>Pengiriman</label>
        <select v-model="tingkat">
          <option disabled value="">-- Pilih --</option>
          <option v-for="t in pengiriman" :key="t" :value="t">{{ t }}</option>
        </select>
      </div>

      <!-- Generated Code Display (live) -->
      <div class="field">
        <label>Kode (akan ter-generate otomatis saat Submit)</label>
        <input :value="generatedCodeDisplay" readonly />
      </div>

      <!-- BUTTON -->
      <button @click="submitForm">Submit</button>

      <!-- HASIL -->
      <transition name="fade">
        <div v-if="submitted" class="result-box">
          <p><strong>Kode:</strong> {{ generatedCode }}</p>
          <p><strong>Nama:</strong> {{ nama }}</p>
          <p><strong>Kelas:</strong> {{ kelas }}</p>
          <p><strong>Jurusan:</strong> {{ jurusan }}</p>
          <p><strong>Tingkat:</strong> {{ tingkat }}</p>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
export default {
  name: "FormDataDO",
  data() {
    return {
      nama: "",
      kelas: "",
      jurusan: "",
      tingkat: "",
      submitted: false,
      counter: 1, // angka awal, akan bertambah setiap submit
      generatedCode: "",

      // opsi select
      upbjj: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
      paket: ["PAKET-UT-001","PAKET-UT-002"],
      pengiriman: ["express","reguler"]
    };
  },
  computed: {
    // menampilkan kode bila sudah ter-generate, kalau belum tampil placeholder kosong
    generatedCodeDisplay() {
      return this.generatedCode || "DO2025-01 (akan ter-generate saat Submit)";
    }
  },
  methods: {
    submitForm() {
      // Validasi sederhana (opsional) — jika semua kosong tetap generate,
      // kalau ingin wajib diisi, tambahkan pemeriksaan di sini.
      // Generate kode dengan format DO2025-XX (XX dua digit)
      const num = this.counter;
      // gunakan padStart untuk dua digit; fallback kalau padStart tidak ada:
      const formatted = String(num).length < 2 ? ("0" + num) : String(num);
      this.generatedCode = `DO2025-${formatted}`;
      this.counter += 1;
      this.submitted = true;

      // jika mau reset input setelah submit, uncomment baris di bawah:
      // this.nama = ""; this.kelas = ""; this.jurusan = ""; this.tingkat = "";
    }
  }
};
</script>

<style scoped>
/* ---------- STYLE FORM TANPA TAILWIND ---------- */

/* Layout dasar */
.form-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f2f4f7;
  padding: 20px;
  font-family: 'Inter', sans-serif;
}

.card {
  background: #ffffff;
  width: 100%;
  max-width: 420px;
  border-radius: 18px;
  padding: 28px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.08);
}

.card h2 {
  text-align: center;
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 16px;
  color: #333;
}

/* Field */
.field {
  margin-bottom: 14px;
}
label {
  font-weight: 600;
  color: #444;
  display: block;
  margin-bottom: 6px;
}

/* Input & Select */
input, select {
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #ccc;
  font-size: 14px;
  outline: none;
  transition: all 0.22s ease;
  box-sizing: border-box;
}
input[readonly] {
  background: #f7fbff;
  cursor: default;
}
input:focus, select:focus {
  border-color: #4e9cff;
  box-shadow: 0 0 0 3px rgba(78,156,255,0.15);
}

/* Button */
button {
  width: 100%;
  padding: 12px 0;
  border: none;
  border-radius: 12px;
  background: #2d7df4;
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.22s ease, transform 0.12s ease;
}
button:hover { background: #1b63c9; }
button:active { transform: translateY(1px); }

/* Box hasil */
.result-box {
  margin-top: 16px;
  background: #e9f1ff;
  border: 1px solid #bcd5ff;
  padding: 12px;
  border-radius: 10px;
  color: #333;
  font-size: 14px;
}

/* Animasi */
.fade-enter-active, .fade-leave-active {
  transition: 0.28s ease;
}
.fade-enter, .fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
