const button = document.querySelector(".menu-toggle");
const nav = document.querySelector("#navlinks");
function closeMenu(){nav.classList.remove("open");button.setAttribute("aria-expanded","false");}
button.addEventListener("click",()=>{const open=nav.classList.toggle("open");button.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){closeMenu();button.focus();}});
window.addEventListener("resize",()=>{if(window.innerWidth>760)closeMenu();});
document.querySelector("#year").textContent=new Date().getFullYear();
const links=[...nav.querySelectorAll('a[href^="#"]')];
if("IntersectionObserver" in window){
const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){links.forEach(link=>{const active=link.hash==="#"+entry.target.id;link.classList.toggle("active",active);if(active)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current");});}}},{rootMargin:"-20% 0px -55% 0px"});
document.querySelectorAll("main section[id]").forEach(section=>observer.observe(section));
}

const printButton=document.querySelector("#print-profile");
if(printButton)printButton.addEventListener("click",()=>window.print());

const themeButton=document.querySelector("#theme-toggle");
function setTheme(dark) {
 document.documentElement.dataset.theme=dark?"dark":"light";
 themeButton.textContent=dark?"☀":"☾";
 themeButton.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme");
 try {localStorage.setItem("portfolio-theme",dark?"dark":"light");} catch(e) {}
}
if(themeButton) {
 let saved; try{saved=localStorage.getItem("portfolio-theme");}catch(e){}
 setTheme(saved==="dark");
 themeButton.addEventListener("click",()=>setTheme(document.documentElement.dataset.theme!=="dark"));
}
