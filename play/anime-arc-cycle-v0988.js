/* Pirate Titans — rotation des environnements selon les arcs de l'ANIME One Piece.
 * DÉCISION CRÉATEUR, 21/11/2026.
 * 1..99=Romance Dawn ; 100..199=Orange Town ; 200..299=Village de Sirop ;
 * ... 4800..4899=Elbaf ; 4900..4999=Romance Dawn, en boucle sans fin.
 * 33 arcs principaux + 16 arcs anime hors-série (pas les simples récapitulatifs).
 * SOURCES (consultées 21/11/2026) :
 * https://furansujapon.com/manga-anime/arcs-one-piece/
 * https://www.toei-animation.com/one-piece-elbaph-announcement/
 *
 * Graphismes : les 7 scènes existantes sont des FALLBACKS TEMPORAIRES, le
 * véritable environnement de chacun des 49 arcs RESTE À PRODUIRE / VALIDER.
 * Les décors futurs peuvent s'appuyer sur arc.id stable pour leur chargement.
 * AUCUN effet sur le combat, les ennemis, les sauvegardes ou le prestige.
 */
(function(root){
 'use strict';
 const SPAN=100;
 // [ID stable, nom, saga, type, décor EXISTANT de secours]
 const ARCS=Object.freeze([
  ["romance-dawn","Romance Dawn","East Blue","principal","eastblue"],
  ["orange-town","Orange Town","East Blue","principal","eastblue"],
  ["village-de-sirop","Village de Sirop","East Blue","principal","eastblue"],
  ["baratie","Baratie","East Blue","principal","eastblue"],
  ["arlong-park","Arlong Park","East Blue","principal","eastblue"],
  ["loguetown","Loguetown","East Blue","principal","eastblue"],
  ["ile-du-navire-de-guerre","Île du navire de guerre","East Blue","hors-serie","eastblue"],
  ["reverse-mountain","Reverse Mountain","Alabasta","principal","eastblue"],
  ["whisky-peak","Whisky Peak","Alabasta","principal","desert"],
  ["little-garden","Little Garden","Alabasta","principal","desert"],
  ["royaume-de-drum","Royaume de Drum","Alabasta","principal","desert"],
  ["alabasta","Alabasta","Alabasta","principal","desert"],
  ["post-alabasta","Post-Alabasta","Alabasta","hors-serie","desert"],
  ["ile-des-chevres","Île des chèvres","Skypiea","hors-serie","eastblue"],
  ["ile-de-ruruka","Île de Ruruka","Skypiea","hors-serie","city"],
  ["jaya","Jaya","Skypiea","principal","eastblue"],
  ["skypiea","Skypiea","Skypiea","principal","city"],
  ["g-8","G-8","Skypiea","hors-serie","war"],
  ["long-ring-long-land","Long Ring Long Land","Water Seven","principal","eastblue"],
  ["oceans-dream","Ocean's Dream","Water Seven","hors-serie","eastblue"],
  ["retour-de-foxy","Retour de Foxy","Water Seven","hors-serie","eastblue"],
  ["water-seven","Water Seven","Water Seven","principal","city"],
  ["enies-lobby","Enies Lobby","Water Seven","principal","war"],
  ["post-enies-lobby","Post-Enies Lobby","Water Seven","principal","city"],
  ["lovely-land","Lovely Land (Ice Hunter)","Thriller Bark","hors-serie","war"],
  ["thriller-bark","Thriller Bark","Thriller Bark","principal","war"],
  ["spa-island","Spa Island","Thriller Bark","hors-serie","cake"],
  ["archipel-des-sabaody","Archipel des Sabaody","Guerre au sommet","principal","rose"],
  ["amazon-lily","Amazon Lily","Guerre au sommet","principal","rose"],
  ["impel-down","Impel Down","Guerre au sommet","principal","war"],
  ["little-east-blue","Little East Blue","Guerre au sommet","hors-serie","eastblue"],
  ["marineford","Marineford","Guerre au sommet","principal","war"],
  ["post-marineford","Post-Marineford","Guerre au sommet","principal","war"],
  ["retour-a-sabaody","Retour à Sabaody","Île des Hommes-Poissons","principal","rose"],
  ["ile-des-hommes-poissons","Île des Hommes-Poissons","Île des Hommes-Poissons","principal","eastblue"],
  ["ambition-de-z","L'Ambition de Z","Dressrosa","hors-serie","war"],
  ["punk-hazard","Punk Hazard","Dressrosa","principal","war"],
  ["recuperation-de-cesar","Récupération de César","Dressrosa","hors-serie","war"],
  ["dressrosa","Dressrosa","Dressrosa","principal","rose"],
  ["silver-mine","Silver Mine","Whole Cake Island","hors-serie","war"],
  ["zou","Zou","Whole Cake Island","principal","wano"],
  ["releve-de-la-marine","Relève de la Marine","Whole Cake Island","hors-serie","war"],
  ["whole-cake-island","Whole Cake Island","Whole Cake Island","principal","cake"],
  ["reverie","Rêverie","Whole Cake Island","principal","rose"],
  ["pays-des-wa","Pays des Wa","Pays des Wa","principal","wano"],
  ["guilde-de-cidre","Guilde de Cidre","Pays des Wa","hors-serie","wano"],
  ["passe-uta","Passé d'Uta","Pays des Wa","hors-serie","rose"],
  ["egghead","Egghead","Saga finale","principal","city"],
  ["elbaf","Elbaf","Saga finale","principal","wano"],
 ].map(([id,name,saga,kind,fallbackStyle])=>
  Object.freeze({id,name,saga,kind,fallbackStyle,artReady:false})));
 const FALLBACKS=Object.freeze({
  eastblue:{emoji:'🌊',props:['🌴','⛵']},
  desert:{emoji:'🏜️',props:['🌵','🏛️']},
  city:{emoji:'🏛️',props:['🏰','🌊']},
  war:{emoji:'⚓',props:['⚓','🏴‍☠️']},
  rose:{emoji:'🌹',props:['🌹','🏟️']},
  cake:{emoji:'🍰',props:['🍭','🎂']},
  wano:{emoji:'⛩️',props:['⛩️','🌸']}
 });
 function zoneInfo(stage){
  const n=Number(stage);
  // Le compteur d'étape du jeu est un entier JS, indépendant des cinq titans.
  const wave=Number.isFinite(n)&&n>=1?Math.floor(n):1;
  const absoluteArc=Math.floor(wave/SPAN);
  const arcIndex=absoluteArc%ARCS.length;
  const arc=ARCS[arcIndex];
  const v=FALLBACKS[arc.fallbackStyle];
  return {
   id:arc.id,arcId:arc.id,name:arc.name,saga:arc.saga,
   kind:arc.kind,arcKind:arc.kind,index:arcIndex,arcIndex,
   cycle:Math.floor(absoluteArc/ARCS.length),
   style:arc.fallbackStyle==='eastblue'?'':arc.fallbackStyle,
   fallbackStyle:arc.fallbackStyle,
   emoji:v.emoji,props:v.props,
   artReady:arc.artReady
  };
 }
 root.PirateAnimeArcCycle=Object.freeze({
  span:SPAN,arcs:ARCS,zoneInfo,
  arcCount:ARCS.length
 });
})(globalThis);
