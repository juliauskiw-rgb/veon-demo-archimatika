// Невеликий інтерфейсний скрипт: закриття мобільного меню, лінія шапки при прокрутці, cookie-повідомлення.
const menu = document.querySelector<HTMLDetailsElement>(".menu");
menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.removeAttribute("open")));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu?.removeAttribute("open"); });

const header = document.querySelector<HTMLElement>(".site-header");
const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const cookie = document.querySelector<HTMLElement>(".cookie");
let seen = false;
try { seen = sessionStorage.getItem("cookie-ok") === "1"; } catch { /* ignore */ }
if (cookie && !seen) {
  cookie.hidden = false;
  cookie.querySelector("button")?.addEventListener("click", () => {
    cookie.hidden = true;
    try { sessionStorage.setItem("cookie-ok", "1"); } catch { /* ignore */ }
  });
}
