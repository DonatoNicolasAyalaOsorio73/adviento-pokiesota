/* ===== ORDEN DE LOS DÍAS =====
   Cada posición es un día (1 al 24) y dice qué juego (con su regalo, historia y canción) va ese día.
   Para reordenar regalos basta con cambiar esta lista. */
(function(){
const ORIG=['catcats','runner','darkmaze','dnd','rushhour','adv6','match3','sokoban','adv9','monkeys','adv11','rhythm','breakout','adv14','words','clue','dial','shield','adv19','simon','ice','story','wordle','epic'];
const ORDER=['catcats','breakout','runner','adv14','dnd','shield','ice','sokoban','adv11','match3','adv9','monkeys','rhythm','darkmaze','rushhour','adv6','dial','words','adv19','simon','clue','story','wordle','epic'];
window.DAYMAP={orig:ORIG,order:ORDER,day:g=>ORDER.indexOf(g)+1,fromOrig:d=>ORDER.indexOf(ORIG[d-1])+1};
})();
