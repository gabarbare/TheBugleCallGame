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
 miroir:{name:'Miroitante',rar:'golden',cost:4,hp:650,shield:350,dmg:60,rate:1,range:55,speed:45,desc:'Bouclier de 350 PV en plus de sa vie.'},
 akira:{name:'Akira',rar:'mystic',cost:5,hp:650,dmg:190,rate:1.4,range:22,speed:85,desc:'Rapide et dévastateur au corps à corps.'},
 garland:{name:'Météores',rar:'mystic',cost:4,spell:1,rad:55,dmg:220,tdmg:70,desc:"Sort : 220 dégâts de zone (70 sur les tours), après 0,8 s."}
};
if(typeof module!=='undefined')module.exports=CARDS;
