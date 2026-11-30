// ==========================================================
// SCRIPT INTERAKTIF MEDIA PEMBELAJARAN MESIN BUBUT
// ==========================================================

// 1. SMOOTH SCROLL (Jika menggunakan link anchor #)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Cek apakah href hanya '#' atau ada targetnya
        const target = this.getAttribute('href');
        if (target && target !== '#') {
            e.preventDefault();
            const targetElement = document.querySelector(target);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// 2. TOMBOL KEMBALI KE ATAS (Floating Button)
const mybutton = document.getElementById("myBtn");
if (mybutton) {
    window.onscroll = function() {
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            mybutton.style.display = "block";
        } else {
            mybutton.style.display = "none";
        }
    };
    
    mybutton.onclick = function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
}

// 3. SISTEM KUIS INTERAKTIF (Contoh 3 Soal)
const kuisData = [
    {
        soal: "Apa fungsi utama dari mesin bubut?",
        opsi: ["Mengikir permukaan", "Memotong logam dengan putaran", "Mengebor lubang kecil", "Menggerinda benda kerja"],
        jawaban: 1
    },
    {
        soal: "Bagian mesin bubut yang berfungsi memegang benda kerja adalah...",
        opsi: ["Toolpost", "Headstock", "Chuck / Cekam", "Tailstock"],
        jawaban: 2
    },
    {
        soal: "Satuan putaran mesin bubut adalah...",
        opsi: ["mm/menit", "RPM", "Newton", "Pascal"],
        jawaban: 1
    }
];

let currentQuestion = 0;
let score = 0;
let userAnswers = [];

function mulaiKuis() {
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    
    const quizResult = document.getElementById("quiz-result");
    const nextBtn = document.getElementById("next-btn");
    
    if (quizResult) quizResult.innerHTML = "";
    if (nextBtn) nextBtn.style.display = "block";
    
    loadQuestion();
}

function loadQuestion() {
    const q = kuisData[currentQuestion];
    const questionEl = document.getElementById("question");
    const optionsEl = document.getElementById("options");
    
    if (!questionEl || !optionsEl) return;

    questionEl.innerHTML = (currentQuestion + 1) + ". " + q.soal;
    
    let optionsHtml = "";
    q.opsi.forEach((opsi, index) => {
        optionsHtml += `<button class="option-btn" onclick="pilihJawaban(${index})">${opsi}</button>`;
    });
    
    optionsEl.innerHTML = optionsHtml;
}

function pilihJawaban(index) {
    const q = kuisData[currentQuestion];
    userAnswers[currentQuestion] = index;
    
    // Highlight pilihan (sederhana)
    const buttons = document.querySelectorAll(".option-btn");
    buttons.forEach(btn => {
        btn.style.background = "#eef2f6";
        btn.style.color = "#1a2639"; // Reset color
    });
    
    if (buttons[index]) {
        buttons[index].style.background = "#2563eb";
        buttons[index].style.color = "#fff";
    }

    // Pindah soal setelah jeda singkat
    setTimeout(nextQuestion, 500);
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < kuisData.length) {
        loadQuestion();
    } else {
        hitungSkor();
    }
}

function hitungSkor() {
    score = 0;
    for (let i = 0; i < kuisData.length; i++) {
        if (userAnswers[i] === kuisData[i].jawaban) {
            score++;
        }
    }
    
    const hasil = document.getElementById("quiz-result");
    const nextBtn = document.getElementById("next-btn");
    
    if (nextBtn) nextBtn.style.display = "none";
    
    if (hasil) {
        hasil.innerHTML = `<h3>Skor Anda: ${score} / ${kuisData.length}</h3>`;
        
        if (score === kuisData.length) {
            hasil.innerHTML += "<p style='color:green;'>Luar Biasa! Anda menguasai materi! 🎉</p>";
        } else {
            hasil.innerHTML += "<p style='color:orange;'>Terus berlatih ya!</p>";
        }
    }
}

// 4. INTERAKSI NAVBAR (Aktifkan link berdasarkan halaman)
document.addEventListener("DOMContentLoaded", function() {
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-links a");
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute("href");
        
        // Lewati tombol login guru atau tombol logout
        if (link.id === "guruModeBtn" || link.id === "btnLogoutSiswa") return;

        if (linkPath === currentPath) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
});
