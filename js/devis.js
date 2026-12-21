(()=>{
const TYPES=["Smartphone","Tablette","Console de jeu","Montre connectée"];
const MARQUES=[["Apple","Samsung","Oppo","Google","Xiaomi","OnePlus","Honor","Realme","Autre"],["Apple","Samsung","Xiaomi","Honor","OnePlus","Oppo","Autre"],["Sony","Nintendo","Microsoft","Autre"],["Apple","Samsung","Google","Xiaomi","OnePlus","Honor","Autre"]];
// Modèles par type (index) et marque : liste indicative, à compléter librement
const l=s=>s.split(",");
const MODELES=[{Apple:l("iPhone 17,iPhone 16,iPhone 15,iPhone 14,iPhone 13,iPhone 12,iPhone 11,iPhone SE"),Samsung:l("Galaxy S25,Galaxy S24,Galaxy S23,Galaxy S22,Galaxy A56,Galaxy A55,Galaxy A35"),Google:l("Pixel 10,Pixel 9,Pixel 8,Pixel 7"),Xiaomi:l("Xiaomi 15,Xiaomi 14,Redmi Note 14,Redmi Note 13"),Oppo:l("Find X8,Reno 13,Reno 12,A80"),OnePlus:l("OnePlus 13,OnePlus 12,Nord 4"),Honor:l("Magic7,Honor 200,Honor 90"),Realme:l("Realme GT 7,Realme 14,Realme 12")},
{Apple:l("iPad,iPad Air,iPad Pro,iPad mini"),Samsung:l("Galaxy Tab S10,Galaxy Tab S9,Galaxy Tab A9"),Xiaomi:l("Xiaomi Pad 7,Redmi Pad")},
{Sony:l("PlayStation 5,PlayStation 4"),Nintendo:l("Switch 2,Switch,Switch OLED,Switch Lite"),Microsoft:l("Xbox Series X,Xbox Series S,Xbox One")},
{Apple:l("Apple Watch Series 11,Apple Watch Series 10,Apple Watch SE,Apple Watch Ultra"),Samsung:l("Galaxy Watch8,Galaxy Watch7,Galaxy Watch Ultra"),Google:l("Pixel Watch 4,Pixel Watch 3")}];
const PANNES=[l("Façade avant / écran,Batterie,Appareil photo arrière,Boutons de volume,Connecteur de charge,Façade arrière,Haut-parleur,Écouteur interne,Lentille appareil photo,Microphone,Problème logiciel,Autre problème"),l("Écran / vitre,Batterie,Connecteur de charge,Appareil photo,Boutons,Haut-parleur,Microphone,Problème logiciel,Autre problème"),l("Pas d’image / port HDMI,Ne s’allume pas,Surchauffe / bruit,Lecteur de jeux,Manette / joystick,Écran,Batterie,Connecteur de charge,Problème logiciel,Autre problème"),l("Écran / vitre,Batterie,Recharge,Boutons / couronne,Capteurs,Problème logiciel,Autre problème")];
const icone=n=>{const p=/cran|Façade|image/.test(n)?"M7 2h10v20H7zM13 6l-3 6h4l-3 6":/Batterie/.test(n)?"M5 7h12v10H5zM20 10v4M8 10v4":/photo|Lentille|Capteur/.test(n)?"M3 7h5l2-3h4l2 3h5v13H3zM9 13a3 3 0 106 0 3 3 0 10-6 0":/parleur|cout|Micro|bruit/.test(n)?"M4 9h4l5-5v16l-5-5H4zM17 8q3 4 0 8":/charge/i.test(n)?"M13 2L5 14h6l-1 8 9-13h-6z":/logiciel/.test(n)?"M3 5h18v14H3zM7 9l3 3-3 3M12 15h5":"M14 5a5 5 0 00-5 7L3 18l3 3 6-6a5 5 0 007-5l-4 3-4-4z";return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`};
const S={type:null,marque:"",modele:"",libre:false,pannes:[],precision:"",nom:"",email:"",tel:"",message:"",ok:false};
let n=1;
const q=new URLSearchParams(location.search).get("type");
if(/^[0-3]$/.test(q))S.type=+q;
const $=s=>document.querySelector(s),box=$("#step");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const choix=(name,val,on,inner,multi)=>`<label class="choice"><input type="${multi?"checkbox":"radio"}" name="${name}" value="${esc(val)}"${on?" checked":""}><span>${inner||esc(val)}</span></label>`;
const champ=(k,label,type,auto)=>`<label class="field">${label}<input type="${type}" data-k="${k}" autocomplete="${auto}" value="${esc(S[k])}"></label>`;
const modeles=()=>MODELES[S.type][S.marque]||[];
const liste=f=>modeles().filter(m=>m.toLowerCase().includes(f.toLowerCase())).map(m=>choix("modele",m,!S.libre&&S.modele===m)).join("")||"<p>Aucun modèle trouvé. Utilisez l’option ci-dessous.</p>";
const vues=[
()=>["Quel appareil souhaitez-vous réparer ?",`<div class="options large">${TYPES.map((t,i)=>choix("type",i,S.type===i,t)).join("")}</div>`],
()=>["Quelle est la marque de votre appareil ?",`<div class="options">${MARQUES[S.type].map(m=>choix("marque",m,S.marque===m,`<b aria-hidden="true">${m==="Autre"?"+":m[0]}</b>${m}`)).join("")}</div>`],
()=>{const a=modeles().length;if(!a)S.libre=true;return["Quel est le modèle de votre appareil ?",(a?`<label class="field">Rechercher<input type="search" id="search" placeholder="Tapez votre modèle"></label><div class="options" id="models">${liste("")}</div><label class="check"><input type="checkbox" id="libre"${S.libre?" checked":""}> Mon modèle n’apparaît pas</label>`:"")+(S.libre?champ("modele","Votre modèle (ou « je ne sais pas »)","text","off"):"")]},
()=>["Que souhaitez-vous réparer ?",`<p>Sélectionnez toutes les pannes à réparer.</p><div class="options">${PANNES[S.type].map(p=>choix("panne",p,S.pannes.includes(p),icone(p)+p,true)).join("")}</div>${champ("precision","Un problème non répertorié ou un détail ?","text","off")}`],
()=>["Vos coordonnées",`<p>Nous avons besoin de vos informations pour vous contacter.</p>${champ("nom","Nom et prénom *","text","name")}${champ("email","Adresse email *","email","email")}${champ("tel","Numéro de téléphone *","tel","tel")}<label class="field">Message (facultatif)<textarea data-k="message" rows="3">${esc(S.message)}</textarea></label><label class="check"><input type="checkbox" id="ok"${S.ok?" checked":""}><span>J’accepte le traitement de mes données pour cette demande, selon la <a href="confidentialite.html" target="_blank">politique de confidentialité</a>. *</span></label>`],
()=>["Votre demande est presque terminée.",`<dl>${[["Type d’appareil",TYPES[S.type],1],["Marque",S.marque,2],["Modèle",S.modele,3],["Pannes",[...S.pannes,S.precision].filter(Boolean).join(", "),4],["Nom et prénom",S.nom,5],["Email",S.email,5],["Téléphone",S.tel,5],["Message",S.message||"Aucun",5]].map(([k,v,e])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd><button type="button" data-go="${e}" aria-label="Modifier : ${k}">Modifier</button></div>`).join("")}</dl><p>Merci pour votre demande ! Le Réparateur Grenoblois va étudier votre demande et vous recontactera sur WhatsApp dans les meilleurs délais afin de vous communiquer un devis personnalisé.</p><p><strong>Pour la transmettre, appuyez sur le bouton puis sur « Envoyer » dans WhatsApp.</strong></p><button type="button" class="btn" id="send">Envoyer ma demande sur WhatsApp</button><div id="after" role="status"></div>`]];
function afficher(focus=true){
const [titre,html]=vues[n-1]();
box.innerHTML=`<h1 tabindex="-1">${titre}</h1>${html}`;
box.classList.remove("enter");void box.offsetWidth;box.classList.add("enter");
$("#bar").value=n;$("#count").textContent=`Étape ${n} sur 6`;$("#error").textContent="";
$("#prev").disabled=n===1;$("#next").hidden=n===6;
if(focus){box.querySelector("h1").focus({preventScroll:true});scrollTo({top:0})}
}
function erreur(){
if(n===1&&S.type===null)return"Choisissez un type d’appareil.";
if(n===2&&!S.marque)return"Choisissez une marque.";
if(n===3&&!S.modele.trim())return"Choisissez ou saisissez votre modèle.";
if(n===4&&!S.pannes.length&&!S.precision.trim())return"Choisissez au moins une panne ou décrivez-la.";
if(n===5){
if(S.nom.trim().length<2)return"Indiquez votre nom et prénom.";
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(S.email.trim()))return"Vérifiez l’adresse email (exemple : nom@domaine.fr).";
if(!/^(0[1-9]\d{8}|(\+|00)\d{8,14})$/.test(S.tel.replace(/[\s.()-]/g,"")))return"Vérifiez le numéro (exemple : 06 12 34 56 78).";
if(!S.ok)return"Cochez la case de consentement pour continuer.";
}
return"";
}
box.addEventListener("input",e=>{const t=e.target;if(t.dataset.k)S[t.dataset.k]=t.value;if(t.id==="search")$("#models").innerHTML=liste(t.value)});
box.addEventListener("change",e=>{const t=e.target;
if(t.name==="type"&&S.type!==+t.value)Object.assign(S,{type:+t.value,marque:"",modele:"",libre:false,pannes:[],precision:""});
if(t.name==="marque"&&S.marque!==t.value)Object.assign(S,{marque:t.value,modele:"",libre:false});
if(t.name==="modele"){S.modele=t.value;if(S.libre){S.libre=false;afficher(false)}}
if(t.name==="panne")S.pannes=t.checked?[...S.pannes,t.value]:S.pannes.filter(p=>p!==t.value);
if(t.id==="libre"){S.libre=t.checked;S.modele="";afficher(false)}
if(t.id==="ok")S.ok=t.checked;
$("#error").textContent="";
});
box.addEventListener("click",async e=>{
const go=e.target.dataset.go;if(go){n=+go;return afficher()}
if(e.target.id!=="send")return;
const c=await config;
const msg=`Bonjour ${c.nom},\n\nJe souhaite obtenir un devis pour une réparation.\n\nAPPAREIL\nType : ${TYPES[S.type]}\nMarque : ${S.marque}\nModèle : ${S.modele}\n\nPANNES\n${[...S.pannes,S.precision].filter(Boolean).map(p=>"- "+p).join("\n")}\n\nCOORDONNÉES\nNom : ${S.nom}\nEmail : ${S.email}\nTéléphone : ${S.tel}\n\nMESSAGE\n${S.message||"Aucun"}\n\nMerci !`;
const url=`https://wa.me/${c.whatsapp}?text=${encodeURIComponent(msg)}`;
const w=window.open(url,"_blank");if(w)w.opener=null;
$("#after").innerHTML=`<p>${w?"WhatsApp doit s’ouvrir. Votre demande n’est transmise qu’après l’envoi du message.":"L’ouverture a été bloquée par votre navigateur."}</p><p><a href="${esc(url)}" target="_blank" rel="noopener">Ouvrir WhatsApp</a></p><p>Si WhatsApp ne s’ouvre pas, copiez ce message et envoyez-le au ${esc(c.telephone)} ou à ${esc(c.email)}.</p><textarea readonly rows="8" aria-label="Message préparé">${esc(msg)}</textarea><button type="button" class="btn ghost" id="copy">Copier le message</button>`;
$("#copy").onclick=ev=>{const b=ev.target;navigator.clipboard?.writeText(msg).then(()=>b.textContent="Message copié").catch(()=>b.textContent="Sélectionnez le texte pour le copier")??($("#after textarea").select(),b.textContent="Texte sélectionné")};
});
$("#prev").onclick=()=>{n--;afficher()};
$("#next").onclick=()=>{const m=erreur();if(m)return $("#error").textContent=m;n++;afficher()};
box.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches("input:not([type=checkbox],[type=radio],[type=search])"))$("#next").click()});
afficher(false);
})();
