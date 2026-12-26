// --- AMBIL ELEMEN DOM ---
const inputKeyword = document.getElementById("input-keyword");
const btnSearch = document.getElementById("btn-search");
const resultsGrid = document.getElementById("results-grid");
const radioInputs = document.querySelectorAll("input[name='suffix-length']");

// Daftar Sampel Kosakata Bahasa Indonesia
const vocabulary = [
    "makan", "minum", "tidur", "bangun", "jalan", "lari", "lompat",
    "buku", "papan", "meja", "kursi", "lampu", "pintu", "jendela",
    "bulan", "bintang", "matahari", "awan", "hujan", "angin", "langit",
    "sekolah", "belajar", "murid", "guru", "kelas", "ujian", "nilai",
    "kucing", "anjing", "kelinci", "burung", "ikan", "cicak", "ular",
    "merah", "kuning", "hijau", "biru", "ungu", "hitam", "putih",
    "senang", "sedih", "marah", "takut", "cantik", "ganteng", "pintar"
];

// --- 1. FUNGSI PENCARI KATA BERIMA ---
function findRhymes() {
    const keyword = inputKeyword.value.trim().toLowerCase();
    
    // Ambil nilai panjang akhiran (2 atau 3 huruf) dari radio button yang dipilih
    let selectedLength = 2;
    radioInputs.forEach(radio => {
        if (radio.checked) selectedLength = parseInt(radio.value);
    });

    if (!keyword) {
        resultsGrid.innerHTML = `<p class="placeholder-text">Masukkan kata kunci akhiran terlebih dahulu!</p>`;
        return;
    }

    // Filter kata dari kosakata yang memiliki akhiran sama
    const matchedWords = vocabulary.filter(word => {
        if (word.length >= selectedLength) {
            const suffix = word.slice(-selectedLength);
            const targetSuffix = keyword.slice(-selectedLength);
            return suffix === targetSuffix;
        }
        return false;
    });

    // Render hasil ke DOM
    resultsGrid.innerHTML = "";

    if (matchedWords.length === 0) {
        resultsGrid.innerHTML = `<p class="placeholder-text">Tidak ditemukan kata dengan akhiran "${keyword}".</p>`;
        return;
    }

    matchedWords.forEach(word => {
        const chip = document.createElement("div");
        chip.className = "word-chip";
        
        // Tandai huruf akhiran agar tebal
        const basePart = word.slice(0, word.length - selectedLength);
        const suffixPart = word.slice(-selectedLength);
        
        chip.innerHTML = `${basePart}<span>${suffixPart}</span>`;
        resultsGrid.appendChild(chip);
    });
}

// --- EVENT LISTENERS ---
btnSearch.addEventListener("click", findRhymes);
inputKeyword.addEventListener("input", findRhymes);
radioInputs.forEach(radio => {
    radio.addEventListener("change", findRhymes);
});

// Inisialisasi awal saat halaman dimuat
findRhymes();
