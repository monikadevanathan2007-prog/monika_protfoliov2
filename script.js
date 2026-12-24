
// Reveal sections while scrolling
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuButton.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.textContent = "☰";
  });
});

// Scroll progress indicator
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;
  document.querySelector(".progress").style.width = progress + "%";
});

// Custom cursor
const cursor = document.querySelector(".cursor");
const glow = document.querySelector(".cursor-glow");

if (window.matchMedia("(pointer:fine)").matches) {
  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  window.addEventListener("mousemove", e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.14;
    glowY += (mouseY - glowY) * 0.14;
    glow.style.left = glowX - 17 + "px";
    glow.style.top = glowY - 17 + "px";
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  document.querySelectorAll("a,button,.interest-card").forEach(el => {
    el.addEventListener("mouseenter", () => {
      glow.style.transform = "scale(1.7)";
      glow.style.borderColor = "#f06ab7";
    });
    el.addEventListener("mouseleave", () => {
      glow.style.transform = "scale(1)";
      glow.style.borderColor = "#9b9fff80";
    });
  });
}

// Subtle 3D project card movement
document.querySelectorAll(".interest-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    if (window.matchMedia("(pointer:coarse)").matches) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    card.style.transform =
      `perspective(800px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-5px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// Gentle parallax on the hero
const hero = document.querySelector(".hero");
window.addEventListener("mousemove", e => {
  if (window.matchMedia("(pointer:coarse)").matches) return;

  const x = (e.clientX / window.innerWidth - 0.5) * 12;
  const y = (e.clientY / window.innerHeight - 0.5) * 12;

  document.querySelectorAll(".hero-orb").forEach((orb, index) => {
    orb.style.marginLeft = `${x * (index + 1)}px`;
    orb.style.marginTop = `${y * (index + 1)}px`;
  });
});
