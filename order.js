/* ===== ORDEN DE LOS DÍAS =====
   Cada posición es un día (1 al 24) y dice qué juego (con su regalo, historia y canción) va ese día.
   Para reordenar regalos basta con cambiar esta lista. */
(function(){
const ORIG=['catcats','runner','darkmaze','dnd','rushhour','adv6','match3','sokoban','adv9','monkeys','adv11','rhythm','adv2','adv14','words','clue','dial','shield','adv19','simon','ice','story','vispera','epic'];
const ORDER=['catcats','adv2','runner','ice','dnd','shield','adv14','sokoban','adv11','match3','simon','monkeys','rhythm','darkmaze','rushhour','adv6','dial','words','adv19','adv9','clue','story','vispera','epic'];
window.DAYMAP={orig:ORIG,order:ORDER,day:g=>ORDER.indexOf(g)+1,fromOrig:d=>ORDER.indexOf(ORIG[d-1])+1};
})();
