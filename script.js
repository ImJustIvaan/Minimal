(() => {
  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, "0");

  // Live clock (only on pages that have it)
  function tick() {
    const d = new Date();
    if ($("time")) $("time").textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
    if ($("date")) $("date").textContent = d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
    if ($("time2")) {
      const h12 = d.getHours() % 12 || 12;
      $("time2").textContent = `${pad(h12)}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
      $("ampm").textContent = d.getHours() < 12 ? "AM" : "PM";
      $("day").textContent = d.toLocaleDateString("en-US", { weekday: "long" }).toUpperCase();
      $("fdate").textContent = d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    }
  }
  if ($("time")) { tick(); setInterval(tick, 1000); }
  if ($("yr")) $("yr").textContent = new Date().getFullYear();

  // Mobile menu
  const btn = document.querySelector(".menu-btn");
  const nav = $("site-nav");
  if (btn && nav) {
    const set = (open) => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  }

  // Pointer-following glass sheen
  document.querySelectorAll(".glass").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // Subtle 3D tilt on cards (fine pointers only)
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    document.querySelectorAll(".tilt:not(.clock-card)").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(800px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) translateY(-4px)`;
      });
      el.addEventListener("pointerleave", () => (el.style.transform = ""));
    });
  }

  // Scroll reveal (content is visible by default; only hidden once JS has run)
  const items = document.querySelectorAll(".card, .spotlight, .connect, .section > h2, .sub");
  items.forEach((el) => el.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      }),
      { threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }
})();
