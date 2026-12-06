// Cartes partagées client + serveur. Stats = propositions de game design (à équilibrer).
const CARDS={
 sol:{name:'Soldats',rar:'commun',cost:3,n:3,hp:110,dmg:40,rate:1,range:16,speed:60,desc:'3 soldats rapides au corps à corps.'},
 demi:{name:'Demi',rar:'commun',cost:3,hp:200,dmg:55,rate:1.1,range:110,speed:45,desc:'Tireuse à distance.'},
 luca:{name:'Luca',rar:'commun',cost:3,hp:300,dmg:25,rate:1,range:70,speed:45,aura:1,desc:'Maestro : les alliés proches attaquent 30 % plus vite (Partition).'},
 poppy:{name:'Poppy',rar:'rare',cost:3,hp:190,dmg:50,rate:1,range:140,speed:45,desc:'Archère télékinésienne : très grande portée, tirs très précis.'},
 oscar:{name:'Oscar',rar:'rare',cost:4,hp:850,dmg:70,rate:1.2,range:24,speed:40,regen:30,desc:'Épéiste immortel : récupère 30 PV par seconde.'},
 cora:{name:'Cora',rar:'golden',cost:4,hp:260,dmg:30,rate:1.2,range:60,speed:45,xfer:{heal:60,every:1.5,r:80},desc:"Transfère les blessures : soigne l'allié le plus blessé de 60 PV ; le coût retombe sur Oscar s'il est proche, sinon sur Cora."},
 odo:{name:'Eudes (Odo)',rar:'golden',cost:4,hp:600,dmg:90,rate:1,range:24,speed:55,leech:.5,desc:'Mercenaire qui contrôle le sang : récupère la moitié des dégâts qu\'il inflige.'},
 tireur:{name:"Tireur d'élite",rar:'rare',cost:4,hp:160,dmg:120,rate:1.8,range:150,speed:40,desc:'Très longue portée, fragile.'},
 zoe:{name:'Zoe',rar:'golden',cost:5,hp:750,dmg:110,rate:1.2,range:22,speed:50,splash:38,desc:'Frappe de zone : touche aussi les ennemis voisins.'},
 miroir:{name:'Miroitante',rar:'golden',cost:4,hp:560,dmg:80,rate:1,range:30,speed:45,tele:{every:6,r:230},desc:"Traverse l'espace sans miroir : toutes les 6 s, elle se téléporte au contact d'un ennemi à 230 ou moins (même au-delà de la rivière). Sa première frappe après le saut inflige le double (coupe-portail)."},
 zahid:{name:'Zahid',rar:'rare',cost:3,hp:300,dmg:55,rate:1,range:22,speed:55,luck:.25,desc:"La chance tourne en sa faveur : 25 % de coups critiques (x2) et 20 % de chances d'esquiver les dégâts."},
 miura:{name:'Miura',rar:'rare',cost:3,hp:220,dmg:100,rate:1,range:22,speed:130,guide:1,charge:1,desc:"Court à une vitesse folle et frappe double au premier coup. Il voit mal en courant : sans Luca à moins de 120 (sa lumière le guide), il ralentit fortement."},
 karl:{name:'Karl',rar:'golden',cost:5,hp:600,dmg:100,rate:1.3,range:90,speed:40,splash:40,desc:"Commandant impérial maître du magnétisme : projette son épée chargée à distance, les dégâts se propagent aux ennemis voisins."},
 theodore:{name:'Théodore',rar:'mystic',cost:5,hp:450,dmg:60,rate:1.1,range:35,speed:40,spawn:{every:4,max:3},desc:"Le Doppelganger : crée un double de lui-même toutes les 4 s (jusqu'à 3 en même temps) à partir de ses cheveux."},
 dup:{name:'Double',rar:'commun',token:1,cost:0,hp:90,dmg:30,rate:1,range:16,speed:55,desc:'Copie de Théodore.'},
 akira:{name:'Akira',rar:'mystic',cost:5,hp:650,dmg:190,rate:1.4,range:22,speed:85,desc:'Rapide et dévastateur au corps à corps.'},
 garland:{name:'Météores',rar:'mystic',cost:4,spell:1,rad:55,dmg:220,tdmg:70,desc:"Sort : 220 dégâts de zone (70 sur les tours), après 0,8 s."}
};
if(typeof module!=='undefined')module.exports=CARDS;
