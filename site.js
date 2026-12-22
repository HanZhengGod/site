{
const pics=[...document.querySelectorAll("#sky picture")];
document.getElementById("hours").addEventListener("change",e=>pics.forEach(p=>p.classList.toggle("on",p.dataset.t===e.target.value)));

// One switch for all moving pictures. Only those on screen play.
const clips=[...document.querySelectorAll("video")],btn=document.querySelector(".play"),seen=new Set();
let on=!matchMedia("(prefers-reduced-motion:reduce)").matches;
const set=()=>{
  document.body.classList.toggle("still",!on);
  btn.setAttribute("aria-label",on?"Pause motion":"Play motion");
  clips.forEach(v=>on&&seen.has(v)?v.play().catch(()=>{}):v.pause());
};
btn.addEventListener("click",()=>{on=!on;set()});
const watch=new IntersectionObserver(es=>{es.forEach(e=>seen[e.isIntersecting?"add":"delete"](e.target));set()},{rootMargin:"20%"});
clips.forEach(v=>watch.observe(v));
set();
}
