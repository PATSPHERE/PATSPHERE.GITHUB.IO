(() => {
 document.documentElement.classList.add("js");
 const nav = document.getElementById("navigation");
 const toggle = document.querySelector(".nav-toggle");
 const menu = document.querySelector(".expertise-menu");
 const close = () => {
   nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); menu.open=false;
 };
 toggle.addEventListener("click", () => {
   if (nav.classList.contains("open")) close();
   else { nav.classList.add("open"); toggle.setAttribute("aria-expanded","true"); }
 });
 document.addEventListener("click", e => { if (!menu.contains(e.target)) menu.open=false; });
 document.addEventListener("keydown", e => {
   if (e.key !== "Escape") return;
   if (menu.open) { menu.open=false; menu.querySelector("summary").focus(); }
   else if (nav.classList.contains("open")) { close(); toggle.focus(); }
 });
 const openPillar = hash => {
   if (!hash) return;
   const card = document.getElementById(hash.slice(1));
   if (card?.classList.contains("pillar")) card.querySelector("details").open=true;
 };
 document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", () => {
   close(); openPillar(a.hash);
 }));
 addEventListener("hashchange", () => openPillar(location.hash)); openPillar(location.hash);
 if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
   const io = new IntersectionObserver(entries => entries.forEach(entry => {
     if (entry.isIntersecting) { entry.target.classList.add("in-view"); io.unobserve(entry.target); }
   }), {threshold:.14});
   document.querySelectorAll(".reveal").forEach(el => io.observe(el));
 }
})();
