// Données partagées client + serveur. Stats et compétences = propositions de game design (à équilibrer).
const CHARS={
 luca:{name:'Luca',ch:'L',rar:'commun',starter:1,role:"Maestro, chef d'orchestre",hp:10,atk:2,rng:1,mov:3,
  skill:{name:'Partition',kind:'note',desc:"Joue une note pour les alliés à 2 cases ou moins de Luca, jusqu'à ton prochain tour. Même note 3 tours de suite : Crescendo (bonus 2).",
   opts:[['off','Note offensive','Alliés proches : +1 dégât.'],['def','Note défensive','Alliés proches : −1 dégât subi.'],['mob','Note de mobilité','Alliés proches : +1 déplacement.']]}},
 sol:{name:'Soldat',ch:'S',rar:'commun',starter:1,role:'Troupe ordinaire (en plusieurs exemplaires)',hp:4,atk:2,rng:1,mov:2,
  skill:{name:'Garde',kind:'guard',desc:"Subit 2 dégâts de moins (minimum 1) jusqu'à ton prochain tour."}},
 
 demi:{name:'Demi',ch:'D',rar:'commun',role:'Branchée, tireuse',hp:6,atk:2,rng:3,mov:3,
  skill:{name:'Vue partagée',kind:'buffrng',desc:"Les alliés à 2 cases ou moins de Demi gagnent +1 portée d'attaque ce tour-ci."}},
 
 cavalier:{name:'Cavalier',ch:'C',rar:'commun',role:'cavalier de l\'armée',hp:5,atk:3,rng:1,mov:4,
  skill:{name:'Bénédiction',kind:'heal',r:2,v:3,target:1,desc:'Soigne 3 PV un allié (lui-même compris) à 2 cases ou moins. Clique ensuite sur la cible.'}},

 lancier:{name:'Lancier',ch:'P',rar:'rare',role:'Garde à la pique',hp:8,atk:3,rng:2,mov:3,
  skill:{name:'Rempart',kind:'guard',desc:"Subit 2 dégâts de moins (minimum 1) jusqu'à ton prochain tour."}},
 
 tireur:{name:'Tireur d\'élite',ch:'T',rar:'rare',role:'Archer embusqué',hp:5,atk:3,rng:3,mov:2,
  skill:{name:'Tir précis',kind:'snipe',r:4,dmg:4,target:1,desc:'Inflige 4 dégâts à un ennemi à 4 cases ou moins. Clique ensuite sur la cible.'}},

 zoe:{name:'Zoe',ch:'Z',rar:'golden',role:'Branchée, atout maître',hp:12,atk:5,rng:1,mov:3,
  skill:{name:'Frappe circulaire',kind:'aoe',dmg:3,desc:'Inflige 3 dégâts à tous les ennemis adjacents.'}},

 miroitante:{name:'Miroitante',ch:'M',rar:'golden',role:'Protecteur de Gallia, pays des miroirs',hp:9,atk:5,rng:2,mov:3,
  skill:{name:'Reflet protecteur',kind:'wardall',desc:"Lui et les alliés à 2 cases ou moins subissent 2 dégâts de moins (minimum 1) jusqu'à ton prochain tour."}},

 kayano:{name:'Kayano',ch:'K',rar:'mystic',role:'Branchée des météorites',hp:8,atk:3,rng:2,mov:3,
  skill:{name:'Pluie de météores',kind:'meteor',r:5,dmg:8,target:1,desc:"Inflige 8 dégâts à un ennemi à 5 cases ou moins et à tous les ennemis qui l'entourent. Clique ensuite sur la cible."}},

 akira:{name:'Akira',ch:'A',rar:'mystic',role:'Protecteur redoutable',hp:16,atk:5,rng:1,mov:4,
  skill:{name:'Coup fatal',kind:'snipe',r:1,dmg:8,target:1,desc:'Inflige 7 dégâts à un ennemi adjacent. Clique ensuite sur la cible.'}}
};
if(typeof module!=='undefined')module.exports=CHARS;
