/* ===== Ajustes de los comentarios de DonaRta =====
   Las frases que dependen de cuántas veces pasó algo («otro», «cuatro hilos», «ya casi»)
   ahora salen solo en el momento correcto. Las rachas (5 aciertos o 3 errores seguidos)
   tienen frases propias de cada juego. */
(function(){
const D=window.DLG;if(!D)return;
const ev=(g,k,lines)=>{D[g]=D[g]||{};D[g].ev=D[g].ev||{};D[g].ev[k]=lines;};
const at=(n,t)=>d=>d.count===n?t:null,from=(n,t)=>d=>d.count>=n?t:null;
// conteos exactos
ev('adv9','thread',[at(1,'¡Un hilo! Brilla más que mi futuro.'),at(2,'Otro hilo de colores. El topo va a llorar de felicidad.'),at(3,'Tres hilos. Ya casi tienes para tejer una bufanda. O una red. Mejor una red.'),at(4,'¡Cuatro hilos! Ahora sí, al Sastre Topo.')]);
ev('adv14','deliver',[at(1,'¡Primera sandía en la carreta! La granjera hizo un bailecito.'),from(2,'Otra sandía en la carreta. La granjera hasta lloró. De felicidad, creo.'),at(3,'Tres sandías. Falta una y la granjera te adopta.')]);
ev('adv19','sheep',[at(1,'¡Primera oveja al corral! Bostezó de alivio.'),from(2,'Otra al corral. Las ovejas te adoran. Bueno, te temen. Pero con cariño.'),from(2,d=>`${d.count} ovejas en el corral. Yo me habría dormido contándolas.`)]);
ev('adv6','bead',[at(1,'¡El primer cartucho! El estuche ya tiene algo que guardar.'),from(2,'Otro cartucho. El búho coleccionista del pueblo estaría orgulloso.'),from(6,d=>`${d.count} cartuchos. El estuche empieza a pesar. Bien.`)]);
ev('dnd','crit',[at(1,'¡VEINTE NATURAL! Hasta yo grité. Bueno, chillé.'),from(2,'¿Otro crítico? Muéstrame esos dados. Están cargados, ¿cierto?')]);
ev('rhythm','streak',[at(1,'¡Diez seguidas! El flan está crujiendo perfecto.'),at(2,'¡Veinticinco seguidas! El chef está llorando de emoción.')]);
ev('rhythm','miss',[d=>`Ya son ${d.count*5} migas que se te pasaron. El flan se está desinflando.`,at(1,'Cinco fallos. El flan te mira decepcionado.')]);
ev('shield','b10',['¡Diez bloqueos! El escudo está calentito.','Diez. Nadie pasa por aquí.']);
ev('shield','b20',['¡Veinte bloqueos! Vas por la mitad. La espada ya está celosa.','Veinte. El escudo ya tiene abolladuras de orgullo.']);
ev('ice','dive',['¡Clavado perfecto! Directo a la barra de mantequilla. Un diez del jurado.']);
ev('words','word',[at(1,'¡Primera palabra! El espejo ya se ve un poquito.'),from(2,'Otra más. Tienes diccionario en la cabeza.'),from(2,'Esa la vi venir. Mentira, no la vi.')]);
ev('words','hint',[at(1,'Pista comprada. Veinte segundos menos. El conocimiento cuesta.'),from(2,'Otra pista. A este paso el espejo te va a cobrar arriendo.')]);
ev('adv14','crow',[at(1,'¡Un cuervo! Viene por tus sandías. Corre hacia él.'),from(2,'Llegó otro cuervo. Estos tienen grupo de chat.')]);
ev('adv9','cloud_escape',[at(1,'Se escapó. La nube tiene más reflejos que yo.'),from(2,'Se fue otra vez. Ni modo, vuelve a bajar. Las nubes son curiosas.')]);
// rachas por juego: 5 aciertos seguidos o 3 errores seguidos
const S={
 catcats:[['Cinco gatitos seguidos. Te deberían dar trabajo en la tienda de pegatinas.'],['Tres cosas que no eran gatos, seguidas. Quince pegatinas menos. Solo gatos, Pokiesota. Gatos.']],
 runner:[['Cinco saltos limpios. Ese hámster ya tiene patrocinador.'],['Tres golpes seguidos. El hámster pide casco.']],
 darkmaze:[['Vas avanzando sin un susto. Las sombras están molestas.'],['Tres sustos seguidos. El gato negro ya se puso nervioso por ti.']],
 dnd:[['Cinco aciertos seguidos. El monstruo está pensando en cambiar de oficio.'],['Te dieron tres golpes seguidos. Defiéndete o tómate una poción, heroína.']],
 rushhour:[['Cinco movimientos seguidos con sentido. Don Quesito ya ve la salida.'],['Tres movimientos que no llevan a nada. Don Quesito suda queso.']],
 match3:[['Cinco combinaciones seguidas. La chocolatería huele a victoria.'],['Tres intercambios que no hacen nada. Los chocolates se derriten de la vergüenza.']],
 sokoban:[['Vas empujando quesos como profesional. La rata toma nota.'],['Tres movimientos que no se pueden. La pared no se mueve, Pokiesota.']],
 monkeys:[['Cinco plátanos seguidos. Desde el globo, la tropa empezó a cantar.'],['Tres golpes seguidos. Titi ya parece un muñeco de nieve con cola.']],
 breakout:[['Cinco máscaras seguidas. Llueven corazones.'],['Tres fallos seguidos con la barra. La bola tiene vida propia.']],
 shield:[['Cinco bloqueos seguidos. El escudo brilla de orgullo.'],['Tres ataques recibidos seguidos. Ese escudo es para usarlo, no para lucirlo.']],
 simon:[['Ni una nota fuera de lugar. Los farolitos del bosque se están encendiendo.'],['Tres notas equivocadas. El Abeto Abuelo se acomodó para seguir durmiendo.']],
 ice:[['Vas deslizándote sin un error. El pingüino ya se cree profesional.'],['Tres resbalones seguidos. El pingüino pide flotador.']],
 words:[['Cinco palabras seguidas. El espejo ya casi se desempaña solo.'],['Tres palabras que no existen. El espejo se empañó más de la risa.']],
 dial:[['Vas bien con los limones. La nevera tiembla.'],['Tres combinaciones fallidas. Don Cítrico está agrio.']],
 wordle:[['Esas letras van muy bien. La isla te susurra la respuesta.'],['Tres intentos difíciles. Piensa en la isla, no en el queso.']],
 rhythm:[['Cinco migas perfectas. El flan cruje como debe.'],['Tres migas tarde. El flan está perdiendo el ritmo.']]};
for(const g in S){D[g]=D[g]||{};D[g].streakgood=S[g][0];D[g].streakbad=S[g][1];}
// las frases sueltas de acierto/error no deben ser genéricas: si un juego no tiene, se queda callado
window.GEN={ok:[],bad:[],streakbad:[],streakgood:[]};
})();
(function(){const D=window.DLG;if(!D)return;
/* frases de acierto/error que coinciden con lo que de verdad pasó */
D.darkmaze.ev.hurt=[d=>d.why==='spike'?'¡Las púas! Salen cuando parpadean. Ve más despacio.':null,d=>d.why==='spike'?'Pisaste las púas. El gato negro hizo «ay» por ti.':null,
  d=>d.why==='ghost'?'¡Te tocó una sombra! Qué escalofrío.':null,d=>d.why==='ghost'?'Esa sombra te estaba esperando en la esquina. Qué grosera.':null];
D.darkmaze.bad=[];D.darkmaze.ok=[];
D.runner.ok=['Va como un rayo con cachetes.','El hámster está en racha. No lo despiertes.'];
D.runner.bad=['¡Pum! El hámster se dio un golpe. Jajaja.','El hámster dice que fue culpa tuya.','Eso dolió hasta aquí.'];
D.ice.bad=['¡Splash! El pingüino se fue a nadar.','Ese hielo ya estaba rajado. El pingüino lo sabía. Tú no.'];
D.ice.ok=['¡Al agujero de pesca! Lago superado.'];
D.match3.bad=[];D.rushhour.bad=[];
})();
(function(){const D=window.DLG;if(!D)return;
const K={pit:['¡Al pozo! El hámster salió con tierra hasta en las orejas.','Ese hueco estaba ahí desde el principio. Solo digo.'],bird:['¡El pájaro! Agáchate cuando vuela bajo. Desliza hacia abajo.','Un pájaro le despeinó los cachetes al hámster.'],
  rock:['¡Pum! Contra la roca. El hámster vio estrellitas.','Esa roca no se movió. El hámster sí. Hacia atrás.'],snow:['¡Bola de nieve en la cara! Venía rodando, eh.','Esa bola de nieve tenía nombre y apellido: el tuyo.'],
  pencil:['Se chocó con el lápiz gigante. Escribió «auch».'],'':['Ay, sus cachetitos.','Eso dolió hasta aquí.']};
D.runner.ev.hit=Object.keys(K).flatMap(k=>K[k].map(t=>d=>((d.kind||'')===k||(!K[d.kind||'']&&k===''))?t:null));
})();
(function(){const D=window.DLG;if(!D||!D.catcats)return;
D.catcats.ev.decoy=[d=>d.kind==='duck'?'¡Era un pato de goma! Hace cuac, no miau. Menos cinco.':null,d=>d.kind==='yarn'?'Tocaste el ovillo. Eso es lo que persiguen los gatos, no un gato. Jajaja.':null,
  d=>d.kind==='fish'?'¡El pescado! Es la comida de los gatos, no un gato. Cinco pegatinas al agua.':null,d=>d.kind==='dona'?'¡Me tocaste a mí! Soy ratón, no gato. Me quedo con tus cinco pegatinas. Jijiji.':null];
D.catcats.ev.dog=[d=>`¡Jajaja, era el perro! Menos cinco. Te quedan ${d.score}.`,'Ese perro ahora te mira feo. Y tú con cinco pegatinas menos.','El perro dice «grr». Yo digo «jajaja».'];
})();
(function(){/* las misiones siguen a su juego cuando cambia el orden de los días */
const Q=window.QUEST,M=window.DAYMAP;if(!Q||!M)return;const old=Object.assign({},Q);Object.keys(Q).forEach(k=>delete Q[k]);Object.keys(old).forEach(d=>{Q[M.fromOrig(+d)]=old[d];});})();
