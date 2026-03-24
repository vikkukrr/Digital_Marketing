
document.querySelectorAll("[data-target]").forEach(item => {
  item.addEventListener("click", () => {
    const target = document.getElementById(item.dataset.target);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: "smooth"
      });
    }
  });
});


// ================= TESTIMONIAL SLIDER =================
const testimonials = [
  {
    text: "Their SEO and website revamp increased our inbound leads significantly. A game-changer for our healthcare brand.",
    author: "Ananya Verma, Marketing Head (Healthcare Brand)"
  },
  {
    text: "DigitalBoost helped us scale our online presence and generate quality leads within just 3 months.",
    author: "Rahul Sharma, Founder (E-Commerce Brand)"
  },
  {
    text: "Professional team with clean execution, clear communication, and real results. Highly recommended!",
    author: "Sneha Patel, CEO (Tech Startup)"
  }
];

let currentIndex = 0;

const textEl = document.getElementById("testimonialText");
const authorEl = document.getElementById("testimonialAuthor");
const dotsEl = document.getElementById("dots");

// ---------- Render dots ----------
function renderDots() {
  dotsEl.innerHTML = "";
  testimonials.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "dot" + (i === currentIndex ? " active" : "");
    dot.onclick = () => goToTestimonial(i);
    dotsEl.appendChild(dot);
  });
}

// ---------- Update testimonial ----------
function updateTestimonial() {
  textEl.style.opacity = 0;
  authorEl.style.opacity = 0;

  setTimeout(() => {
    textEl.textContent = `"${testimonials[currentIndex].text}"`;
    authorEl.textContent = `— ${testimonials[currentIndex].author}`;

    textEl.style.opacity = 1;
    authorEl.style.opacity = 1;

    renderDots();
  }, 300);
}

// ---------- Controls ----------
function nextTestimonial() {
  currentIndex = (currentIndex + 1) % testimonials.length;
  updateTestimonial();
}

function prevTestimonial() {
  currentIndex =
    (currentIndex - 1 + testimonials.length) % testimonials.length;
  updateTestimonial();
}

function goToTestimonial(index) {
  currentIndex = index;
  updateTestimonial();
}

// ---------- Init ----------
if (textEl && authorEl && dotsEl) {
  updateTestimonial();
  setInterval(nextTestimonial, 4000);
}
