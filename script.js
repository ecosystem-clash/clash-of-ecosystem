// ==============================
// NAVBAR MOBILE
// ==============================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ==============================
// SMOOTH SCROLL NAVBAR
// ==============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// ==============================
// REVEAL SAAT SCROLL
// ==============================
const revealElements = document.querySelectorAll('.reveal');

if (revealElements.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(el => observer.observe(el));
}

// ==============================
// FALLBACK GAMBAR JIKA GAGAL DIMUAT
// ==============================
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => {
    const wrapper = img.parentElement;
    const fallbackText = img.alt || 'Gambar belum ditambahkan';

    if (wrapper && !wrapper.classList.contains('image-fallback')) {
      wrapper.classList.add('image-fallback');
      wrapper.innerHTML = `
        <div class="image-fallback__box">
          <span>${fallbackText}</span>
        </div>
      `;
    } else {
      img.style.display = 'none';
    }
  });
});

// ==============================
// SIDEBAR LMS: ACTIVE LINK
// ==============================
const lessonLinks = document.querySelectorAll('.lms-nav__item');
const lessonCards = document.querySelectorAll('.lesson-card');

if (lessonLinks.length && lessonCards.length) {
  const lessonObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        lessonLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.lms-nav__item[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, {
    threshold: 0.4
  });

  lessonCards.forEach(card => lessonObserver.observe(card));
}

if (lessonLinks.length) {
  lessonLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}const questions = [
  {
    q: "Lebah dan bunga termasuk simbiosis apa?",
    options: ["Mutualisme", "Komensalisme", "Parasitisme"],
    answer: "Mutualisme"
  },
  {
    q: "Ikan remora dan hiu termasuk?",
    options: ["Mutualisme", "Komensalisme", "Parasitisme"],
    answer: "Komensalisme"
  },
  {
    q: "Benalu dan pohon termasuk?",
    options: ["Mutualisme", "Komensalisme", "Parasitisme"],
    answer: "Parasitisme"
  }
];

let currentIdx = 0;
let score = 0;

function loadQuestion() {
  const q = questions[currentIdx];
  document.getElementById("question-text").innerText = q.q;

  const optDiv = document.getElementById("options");
  optDiv.innerHTML = "";
  document.getElementById("feedback").innerText = "";

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(opt);
    optDiv.appendChild(btn);
  });
}

function checkAnswer(selected) {
  const feedback = document.getElementById("feedback");

  if (selected === questions[currentIdx].answer) {
    feedback.innerText = "Benar!";
    feedback.style.color = "green";
    score += 10;
  } else {
    feedback.innerText = "Salah!";
    feedback.style.color = "red";
  }

  document.getElementById("score-val").innerText = score;
  currentIdx++;

  if (currentIdx < questions.length) {
    setTimeout(loadQuestion, 1200);
  } else {
    setTimeout(() => {
      document.querySelector(".game-container").innerHTML =
        `<h3>Skor Akhir: ${score}</h3>
         <button onclick="location.reload()">Ulangi</button>`;
    }, 1200);
  }
}

loadQuestion();