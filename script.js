const words=["Web Developer","Database Enthusiast","Data Analyst","System Analyst"];
let w=0,c=0,del=false;const el=document.getElementById("typed");
(function type(){const t=words[w];el.textContent=t.slice(0,c);
if(!del&&c<t.length){c++;setTimeout(type,90)}
else if(!del){del=true;setTimeout(type,1400)}
else if(c>0){c--;setTimeout(type,45)}
else{del=false;w=(w+1)%words.length;setTimeout(type,300)}})();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("show")}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
document.getElementById("year").textContent=new Date().getFullYear();
const menu=document.getElementById("menu");
document.getElementById("menuBtn").onclick=()=>menu.classList.toggle("open");
menu.querySelectorAll("a").forEach(a=>a.onclick=()=>menu.classList.remove("open"));
const tb=document.getElementById("themeBtn");
if(localStorage.theme==="light")document.body.classList.add("light");
tb.onclick=()=>{document.body.classList.toggle("light");localStorage.theme=document.body.classList.contains("light")?"light":"dark"};
