tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
        display: ['"Space Grotesk"', "sans-serif"],
      },
      colors: {
        perkusir: {
          bg: "#0b0a14",
          card: "#151326",
          purple: "#9333ea",
          cyan: "#38bdf8",
          orange: "#fb923c",
        },
      },
    },
  },
};
// 1. Toggle Menu Mobile
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const mobileLinks = document.querySelectorAll(".mobile-link");

mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });
});

// 2. Tombol Saweria (pilihan Mas Baron / Mas Bonbon)
const saweriaBtn = document.getElementById("saweriaBtn");
const saweriaMenu = document.getElementById("saweriaMenu");

if (saweriaBtn && saweriaMenu) {
  saweriaBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = saweriaMenu.classList.toggle("hidden");
    saweriaBtn.setAttribute("aria-expanded", String(!isHidden));
  });

  document.addEventListener("click", (e) => {
    if (!saweriaMenu.classList.contains("hidden") && !saweriaMenu.contains(e.target) && e.target !== saweriaBtn) {
      saweriaMenu.classList.add("hidden");
      saweriaBtn.setAttribute("aria-expanded", "false");
    }
  });

  saweriaMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      saweriaMenu.classList.add("hidden");
      saweriaBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// 3. Acak Quotes / Pantun Receh PERKUSIR
const quotesList = [
  '"Beli sisir di pasar pagi, jangan lupa bawa uang pas.\nWalau heatsink rapat sekali, yang penting hati tetap luas."',
  '"Niat hati cuma mampir sebentar pas live, eh tahu-tahu udah jam 11 malam aja."',
  '"Jalan-jalan ke kota tua, pulangnya beli es kelapa muda.\nNonton Mas Bonbon dan Mas Baron berdua, capek seharian langsung sirna."',
  '"Kenapa disebut VGA sisir? Karena kalau komentar kita sepi, suasananya langsung ikut kusut."',
  '"Kopi boleh dingin, asalkan kolom komentar live PERKUSIR tetap hangat dan rame!"',
  '"Ikan hiu makan tomat, yang baca ini semoga besok rezekinya merapat!"',
];

const quoteDisplay = document.getElementById("quoteDisplay");
const randomQuoteBtn = document.getElementById("randomQuoteBtn");
let lastQuoteIndex = 0;

randomQuoteBtn.addEventListener("click", () => {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * quotesList.length);
  } while (randomIndex === lastQuoteIndex && quotesList.length > 1);

  lastQuoteIndex = randomIndex;
  quoteDisplay.style.opacity = "0";
  setTimeout(() => {
    quoteDisplay.textContent = quotesList[randomIndex];
    quoteDisplay.style.opacity = "1";
  }, 150);
});
