// Une seule réponse ouverte à la fois (les <details> fonctionnent aussi sans JS)
document.querySelectorAll(".faq details").forEach(d=>d.addEventListener("toggle",()=>{
if(d.open)document.querySelectorAll(".faq details[open]").forEach(o=>o!==d&&(o.open=false));
}));
