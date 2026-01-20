const API_URL =
  "https://script.google.com/macros/s/AKfycbwuvrXFMQgGrjhGQ-dD_vo0v2W_P5lCUd7SaY_x82JNCl5wxC2985_bsAo1o5wrTJM/exec";
const perHalaman = 3;
let waktu = 1200;

let halaman = 0;
let timer;
let waktuHabis = false;
let jawaban = {};

const soal = [
  {
    t: "Makna cinta tanah air menurut nilai Pancasila adalah?",
    p: [
      "Menempatkan kepentingan nasional di atas kepentingan pribadi dan golongan",
      "Menunjukkan kebanggaan simbolik tanpa tindakan nyata",
      "Mengutamakan budaya nasional dengan menolak budaya lain",
      "Mendukung kebijakan negara tanpa sikap kritis",
    ],
    j: 0,
  },
  {
    t: "Pancasila sebagai dasar negara memiliki konsekuensi bahwa seluruh peraturan harus?",
    p: [
      "Disesuaikan dengan kepentingan pemerintah",
      "Bersumber dan tidak bertentangan dengan nilai Pancasila",
      "Mengikuti perkembangan global tanpa batas",
      "Menyesuaikan kehendak mayoritas masyarakat",
    ],
    j: 1,
  },
  {
    t: "Sikap toleransi beragama yang paling tepat sesuai sila pertama adalah?",
    p: [
      "Menghormati pelaksanaan ibadah agama lain tanpa mencampuri keyakinannya",
      "Mengikuti kegiatan keagamaan lain sebagai bentuk toleransi",
      "Menyamakan seluruh ajaran agama agar tidak terjadi konflik",
      "Menghindari pembicaraan agama di ruang publik",
    ],
    j: 0,
  },
  {
    t: "Perwujudan sila kemanusiaan yang adil dan beradab tercermin dalam sikap?",
    p: [
      "Memperlakukan semua orang sama tanpa mempertimbangkan kondisi",
      "Mengakui hak dan kewajiban setiap manusia secara proporsional",
      "Mendahulukan kepentingan kelompok mayoritas",
      "Memberi bantuan hanya kepada pihak yang menguntungkan",
    ],
    j: 1,
  },
  {
    t: "Musyawarah mufakat dalam sila keempat bertujuan untuk?",
    p: [
      "Menghindari perbedaan pendapat",
      "Mencapai keputusan terbaik yang dapat diterima bersama",
      "Menjamin kemenangan suara terbanyak",
      "Mempercepat pengambilan keputusan",
    ],
    j: 1,
  },
  {
    t: "Keadilan sosial menurut Pancasila menolak konsep?",
    p: [
      "Persamaan hak",
      "Pemerataan kesempatan",
      "Kesewenang-wenangan ekonomi",
      "Keseimbangan hak dan kewajiban",
    ],
    j: 2,
  },
  {
    t: "Pancasila disebut ideologi terbuka karena?",
    p: [
      "Dapat diganti sesuai kepentingan politik",
      "Nilai dasarnya bersifat tetap, penerapannya dinamis",
      "Mengikuti seluruh ideologi dunia",
      "Bersifat fleksibel tanpa batasan nilai",
    ],
    j: 1,
  },
  {
    t: "Perilaku yang paling mencerminkan sila persatuan di lingkungan sekolah adalah?",
    p: [
      "Mengikuti kegiatan kelompok sendiri",
      "Berpartisipasi aktif dalam kegiatan bersama tanpa membedakan latar belakang",
      "Menghindari konflik dengan tidak terlibat kegiatan apa pun",
      "Menjaga hubungan baik dengan kelompok tertentu",
    ],
    j: 1,
  },
  {
    t: "Nilai utama yang membedakan Paskibraka dari kegiatan seremonial lainnya adalah?",
    p: [
      "Kerapian dan ketepatan baris-berbaris",
      "Internalisasi nilai Pancasila dan kepemimpinan",
      "Tingkat kesulitan latihan fisik",
      "Eksklusivitas keanggotaan",
    ],
    j: 1,
  },
  {
    t: "Tujuan utama pembentukan Paskibraka menurut pembinaan BPIP adalah?",
    p: [
      "Menyiapkan petugas upacara kenegaraan",
      "Membentuk kader pemimpin berkarakter Pancasila",
      "Melatih disiplin generasi muda",
      "Meningkatkan prestasi non-akademik",
    ],
    j: 1,
  },
  {
    t: "Penggagas awal Pasukan Pengibar Bendera Pusaka adalah?",
    p: [
      "Soekarno sebagai Presiden RI",
      "Mohammad Hatta sebagai Wakil Presiden",
      "Husein Mutahar sebagai tokoh kepanduan",
      "Sudirman sebagai Panglima TNI",
    ],
    j: 2,
  },
  {
    t: "Makna angka 17–8–45 dalam formasi Paskibraka berkaitan langsung dengan?",
    p: [
      "Hari lahir Pancasila",
      "Momentum Proklamasi Kemerdekaan Indonesia",
      "Tanggal pembentukan Paskibraka",
      "Hari bersejarah kebangkitan nasional",
    ],
    j: 1,
  },
  {
    t: "Sikap disiplin seorang Paskibraka paling tepat diwujudkan melalui?",
    p: [
      "Ketaatan pada instruksi selama latihan saja",
      "Konsistensi sikap dan perilaku dalam kehidupan sehari-hari",
      "Kepatuhan saat diawasi pelatih",
      "Kedisiplinan hanya dalam kegiatan upacara",
    ],
    j: 1,
  },
  {
    t: "Proklamasi Kemerdekaan Indonesia memiliki makna hukum internasional yaitu?",
    p: [
      "Berakhirnya penjajahan Belanda",
      "Pernyataan lahirnya negara yang berdaulat",
      "Dimulainya pemerintahan baru",
      "Pengakuan otomatis dari dunia internasional",
    ],
    j: 1,
  },
  {
    t: "Peristiwa Rengasdengklok bertujuan untuk?",
    p: [
      "Mengamankan tokoh proklamator dari Jepang",
      "Mendesak pelaksanaan proklamasi tanpa campur tangan Jepang",
      "Menunda proklamasi demi stabilitas",
      "Menghindari konflik internal bangsa",
    ],
    j: 1,
  },
  {
    t: "Nilai utama yang dapat diteladani dari Sumpah Pemuda adalah?",
    p: [
      "Kesamaan budaya",
      "Persatuan dalam keberagaman",
      "Dominasi satu golongan",
      "Keseragaman identitas",
    ],
    j: 1,
  },
  {
    t: "Sebagai calon Paskibraka, memahami sejarah bangsa penting karena?",
    p: [
      "Menjadi syarat kelulusan seleksi",
      "Membangun kesadaran identitas dan tanggung jawab kebangsaan",
      "Menambah pengetahuan akademik",
      "Meningkatkan rasa bangga simbolik",
    ],
    j: 1,
  },
  {
    t: "Hari Pahlawan diperingati untuk mengenang?",
    p: [
      "Peristiwa Proklamasi",
      "Perlawanan rakyat Surabaya terhadap penjajah",
      "Pembentukan TNI",
      "Sumpah Pemuda",
    ],
    j: 1,
  },
  {
    t: "Makna kemerdekaan bagi bangsa Indonesia menurut Pancasila adalah?",
    p: [
      "Kebebasan individu tanpa batas",
      "Kedaulatan untuk mengatur kehidupan berbangsa secara bertanggung jawab",
      "Terlepas dari pengaruh global",
      "Kemenangan politik atas bangsa lain",
    ],
    j: 1,
  },
  {
    t: "Sikap paling tepat calon Paskibraka terhadap perbedaan pendapat adalah?",
    p: [
      "Menghindari perbedaan agar tetap rukun",
      "Menghargai pendapat lain dan mencari titik temu melalui musyawarah",
      "Mengalah demi menjaga hubungan",
      "Mempertahankan pendapat pribadi",
    ],
    j: 1,
  },
];

function mulaiUjian() {
  const nama = namaInput();
  const sekolah = sekolahInput();
  const daerah = daerahInput();
  if (!nama || !sekolah || !daerah) return alert("Lengkapi data!");

  localStorage.setItem("nama", nama);
  localStorage.setItem("sekolah", sekolah);
  localStorage.setItem("daerah", daerah);

  document.querySelector(".info").classList.add("hidden");
  document.querySelector(".timer").classList.remove("hidden");
  document.querySelector(".progress-box").classList.remove("hidden");
  navSoal.classList.remove("hidden");
  quizForm.classList.remove("hidden");

  mulaiTimer();
  tampilkan();
}

function mulaiTimer() {
  timer = setInterval(() => {
    waktu--;
    time.textContent = `${Math.floor(waktu / 60)}:${String(waktu % 60).padStart(
      2,
      "0"
    )}`;
    if (waktu <= 0) {
      waktuHabis = true;
      clearInterval(timer);
      alert("Waktu habis, jawaban dikirim.");
      kirim();
    }
  }, 1000);
}

function tampilkan() {
  window.scrollTo(0, 0);
  soalContainer.innerHTML = "";
  const start = halaman * perHalaman;

  soal.slice(start, start + perHalaman).forEach((x, i) => {
    const idx = start + i;
    soalContainer.innerHTML += `
    <div class="question">
      <p>${idx + 1}. ${x.t}</p>
      ${x.p
        .map(
          (a, j) => `
        <label>
          <input type="radio" name="q${idx}" value="${j}"
            ${jawaban[idx] === j ? "checked" : ""}>
          ${a}
        </label>`
        )
        .join("")}
    </div>`;
  });

  nextBtn.textContent =
    start + perHalaman >= soal.length ? "Selesai" : "Berikutnya ➡";

  pasangAutoSave();
  updateProgress();
  buatNavigasi();
}

function pasangAutoSave() {
  document.querySelectorAll("input[type=radio]").forEach((r) => {
    r.onchange = () => {
      jawaban[Number(r.name.replace("q", ""))] = Number(r.value);
      updateProgress();
      buatNavigasi();
    };
  });
}

function simpan() {
  document.querySelectorAll("input[type=radio]:checked").forEach((r) => {
    jawaban[Number(r.name.replace("q", ""))] = Number(r.value);
  });
}

function berikutnya() {
  simpan();
  if ((halaman + 1) * perHalaman >= soal.length) {
    kirim(); // ← INI KUNCI
  } else {
    halaman++;
    tampilkan();
  }
}

function sebelumnya() {
  simpan();
  if (halaman > 0) {
    halaman--;
    tampilkan();
  }
}

function semuaTerjawab() {
  for (let i = 0; i < soal.length; i++) if (jawaban[i] === undefined) return i;
  return -1;
}

function kirim() {
  simpan();
  if (!waktuHabis) {
    const k = semuaTerjawab();
    if (k !== -1) {
      alert(`Soal ${k + 1} belum dijawab`);
      halaman = Math.floor(k / perHalaman);
      tampilkan();
      return;
    }
  }

  clearInterval(timer);

  let benar = 0;
  soal.forEach((s, i) => {
    if (jawaban[i] === s.j) benar++;
  });
  const nilai = Math.round((benar / soal.length) * 100);
  localStorage.setItem("nilai", nilai);

  const fd = new FormData();
  fd.append("nama", localStorage.getItem("nama"));
  fd.append("sekolah", localStorage.getItem("sekolah"));
  fd.append("daerah", localStorage.getItem("daerah"));
  fd.append("nilai", nilai);

  fetch(API_URL, { method: "POST", body: fd }).finally(
    () => (location.href = "hasil.html")
  );
}

function updateProgress() {
  const j = Object.keys(jawaban).length;
  progressBar.style.width = `${(j / soal.length) * 100}%`;
  progressText.textContent = `${j} / ${soal.length}`;
}

function buatNavigasi() {
  navSoal.innerHTML = "";
  soal.forEach((_, i) => {
    const b = document.createElement("button");
    b.textContent = i + 1;
    if (jawaban[i] !== undefined) b.classList.add("answered");
    if (Math.floor(i / perHalaman) === halaman) b.classList.add("active");
    b.onclick = () => {
      simpan();
      halaman = Math.floor(i / perHalaman);
      tampilkan();
    };
    navSoal.appendChild(b);
  });
}

const namaInput = () => nama.value.trim();
const sekolahInput = () => sekolah.value.trim();
const daerahInput = () => daerah.value.trim();
