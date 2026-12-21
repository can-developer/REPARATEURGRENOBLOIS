// Copie de secours de config.json (utilisée si le site est ouvert en double-clic)
const DEFAUT={"nom":"Le Réparateur Grenoblois","zone":"Grenoble et alentours (38)","telephone":"06 59 87 34 60","whatsapp":"33659873460","email":"lereparateurgrenoblois@gmail.com","description":"Réparation de smartphones, tablettes, consoles et montres connectées à Grenoble et ses alentours."};
window.config=fetch("config.json").then(r=>r.ok?r.json():DEFAUT).catch(()=>DEFAUT);
