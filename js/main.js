(()=>{
const $=s=>document.querySelector(s), links=[["","Accueil"],["services","Services"],["avantages","Nos avantages"],["apropos","À propos"],["faq","FAQ"]];
const nav=links.map(([h,t])=>`<a href="index.html${h?'#'+h:''}">${t}</a>`).join("");
const logo=`<a class="logo" href="index.html"><img class="avatar" src="assets/logos/profil.webp" alt="" width="46" height="46"><span>Le Réparateur<br>Grenoblois</span></a>`;
$("#header").innerHTML=`<div class="wrap bar">${logo}<nav id="nav" aria-label="Navigation principale">${nav}</nav><a class="btn small" href="devis.html">Obtenir un devis</a><button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav"><i></i><i></i></button></div>`;
$("#footer").innerHTML=`<div class="wrap foot"><div>${logo}<p data-c="description"></p></div><div><h3>Navigation</h3>${nav}</div><div><h3>Services</h3>${["Smartphones","Tablettes","Consoles","Montres"].map((t,i)=>`<a href="devis.html?type=${i}">${t}</a>`).join("")}</div><div><h3>Contact</h3><a data-wa target="_blank" rel="noopener">WhatsApp : <span data-c="telephone"></span></a><a data-mail><span data-c="email"></span></a><p data-c="zone"></p></div></div><div class="wrap legal"><a href="mentions-legales.html">Mentions légales</a><a href="confidentialite.html">Politique de confidentialité</a></div>`;
const b=$(".burger"),h=$("#header");
const menu=o=>{h.classList.toggle("open",o);b.setAttribute("aria-expanded",o)};
b.onclick=()=>menu(!h.classList.contains("open"));
$("#nav").onclick=()=>menu(false);
addEventListener("keydown",e=>e.key==="Escape"&&menu(false));
addEventListener("scroll",()=>h.classList.toggle("scrolled",scrollY>10),{passive:true});
config.then(c=>{
document.querySelectorAll("[data-c]").forEach(e=>e.textContent=c[e.dataset.c]);
document.querySelectorAll("[data-wa]").forEach(e=>e.href="https://wa.me/"+c.whatsapp);
document.querySelectorAll("[data-mail]").forEach(e=>e.href="mailto:"+c.email);
});
if("IntersectionObserver" in window){
const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll(".reveal").forEach(e=>{e.classList.add("wait");o.observe(e)});
}
})();
