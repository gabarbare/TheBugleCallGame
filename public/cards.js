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
 pluie:{name:'Pluie de flèches',rar:'rare',cost:3,spell:1,zone:'rain',rad:70,dur:3,tick:.5,dmg:35,tdmg:12,desc:"Sort : pendant 3 s, des flèches s'abattent sur la zone (35 dégâts toutes les 0,5 s aux unités ennemies, 12 aux bâtiments et à la Spire)."},
 retrait:{name:'Retrait',rar:'rare',cost:3,spell:1,zone:'retreat',rad:70,dur:3,desc:"Sort : les unités ennemies dans la zone reculent vers leur camp jusqu'à en sortir, puis repartent à l'assaut."},
 meteore:{name:'Météore',rar:'mystic',cost:4,spell:1,rad:60,dmg:260,tdmg:220,needs:'garland',desc:'Sort (deck avec Kayano uniquement) : une météorite tombe après 0,8 s : 260 dégâts de zone, 220 sur les bâtiments et la Spire.'},
 camp:{name:'Camp de soldats',rar:'rare',cost:4,building:1,hp:600,life:30,spawn:{every:5,unit:'sol'},desc:'Bâtiment (30 s) : crée un soldat toutes les 5 s.'},
 miroirpose:{name:'Miroir',rar:'golden',cost:2,building:1,mirror:1,hp:300,life:40,needs:'miroir',desc:"Bâtiment (deck avec la Miroitante uniquement) : pose un miroir n'importe où, hors des Spires. Un bouton permet alors à la Miroitante de s'y téléporter (40 s)."},
 skyfall:{name:'Tombé du ciel',rar:'golden',cost:4,hp:260,dmg:100,rate:1.5,range:22,speed:55,charge:1,fall:{every:7,r:240,speed:340,dur:.45},desc:"Le Branché qui tombe du ciel : sa gravité folle le fait chuter vers sa cible. Toutes les 7 s, il se jette à toute vitesse sur un ennemi à 240 ou moins, avec une première frappe double. Vieux et fragile."},
 tourarcher:{name:"Tour d'archer",rar:'rare',cost:4,building:1,hp:650,life:45,shoot:{dmg:35,rate:1,range:120},onDeath:'archer',desc:"Bâtiment (45 s) : un archer tire depuis la tour (35 dégâts par seconde, portée 120). Quand la tour tombe, l'archer en sort et continue de se battre."},
 archer:{name:'Archer',rar:'commun',token:1,cost:0,hp:150,dmg:45,rate:1,range:100,speed:45,desc:"L'archer de la tour."},
 dup:{name:'Double',rar:'commun',token:1,cost:0,hp:90,dmg:30,rate:1,range:16,speed:55,desc:'Copie de Théodore.'},
 akira:{name:'Akira',rar:'mystic',cost:5,hp:650,dmg:190,rate:1.4,range:22,speed:85,desc:'Rapide et dévastateur au corps à corps.'},

 garland:{name:'Kayano',rar:'mystic',cost:6,hp:380,dmg:30,rate:1.2,range:80,speed:38,meteor:{first:3,every:8,r:280,dmg:260,tdmg:220,rad:60,delay:1},desc:"La Garland, 13 ans, fragile mais capable de détruire des nations : toutes les 8 s, elle fait tomber une météorite sur la zone ennemie la plus dense à 280 de portée (260 dégâts de zone, 220 sur la Spire), après 1 s d'alerte."},
 meteor:{name:'Météorite',rar:'mystic',token:1,spell:1,cost:0,rad:60,dmg:260,tdmg:220,desc:'Sort de Kayano.'}
};
if(typeof module!=='undefined')module.exports=CARDS;
