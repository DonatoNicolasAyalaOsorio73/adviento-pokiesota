/* Diálogos de DonaRta para cada juego: inicio, aciertos, errores y victoria */
window.DLG={
 catcats:{intro:['¡Pokiesota! Los gatitos del pueblo se escondieron en cajas de regalo.','Tócalos apenas asomen la cabeza para ganarte sus pegatinas. Todos los gatitos cuentan: blancos, naranjas, negros y grises. El dorado vale triple.','Pero en las cajas también se esconden cosas que NO son gatos: el perro gruñón, un pato de goma, un ovillo, un pescado… Esos te quitan cinco. Y tocar una caja vacía te quita una.'],
   ok:['¡Atrapado! Ese gatito ni lo vio venir.','Muy rápida. ¿Segura que no eres un gato?','Eso es. Los gatitos te respetan.','¡Miau! Digo… ¡bien hecho!'],
   bad:[],
   win:['¡Juntaste todas las pegatinas! Los gatitos ya te consideran de la familia.']},
 runner:{intro:['El hámster del pueblo quiere correr la gran maratón navideña.','Toca para saltar. Si tocas otra vez en el aire, salta doble. Desliza hacia abajo para agacharte bajo los pájaros.','Hay cuatro paisajes y una bandera de control cada 250 metros. Los pozos no perdonan. Corre, pequeña bola de pelos.'],
   ok:['¡Qué salto! Parece un hámster olímpico.','Semilla para la bolsa.','Va como un rayo con cachetes.'],
   bad:['¡Pum! Directo a la roca. Jajaja.','El hámster dice que fue culpa tuya.','Eso dolió hasta aquí.'],
   win:['¡Mil metros! El hámster está agotado pero feliz. Hay héroes que corren por menos.']},
 darkmaze:{intro:['Este laberinto se apaga de noche, y algo vive aquí adentro…','Primero busca la llave. Sin ella no podrás abrir la jaula del gato negro.','Las sombras te siguen si te ven de cerca. Las púas suben y bajan con su propio ritmo. Hay más de un camino: úsalos.'],
   ok:['¡La llave! Ahora busca al gatito.','Bien, sigue así. No mires atrás.'],
   bad:['Te atrapó una sombra. Jajaja… perdón, qué miedo.','¡Las púas! Ve más despacio, aventurera.','Esa sombra te estaba esperando. Qué grosera.'],
   win:['¡Rescataste al gato negro! Dice gracias. Bueno, dice "miau", pero suena a gracias.']},
 dnd:{intro:['Es peligroso ir sola. Toma estos dados.','Mira siempre el letrero de arriba: te dice qué va a hacer el monstruo. Si prepara algo fuerte, DEFIÉNDETE. Si te defiendes y falla, le contraatacas.','Hablar y Dar poción funcionan mejor cuando le queda poca vida. Y si lo dejas en las últimas… a veces te suplica. Tú decides si perdonas.'],
   ok:[],bad:[],win:[]},
 rushhour:{intro:['El queso pegajoso quedó atrapado en el tráfico de la cocina.','Desliza los bloques para abrirle paso hasta la salida.','Pista gratis: casi siempre hay que mover primero lo que parece que no estorba.'],
   ok:['¡Ya va saliendo!','Buen movimiento.','Don Quesito ya huele la libertad.'],
   bad:['Ese bloque no se mueve así. Jeje.'],
   win:['¡Don Quesito es libre! Se va a derretir de la emoción.']},
 beads:{intro:['Se regaron las cuentas del estuche de 24 ranuras.','Toca a la izquierda o a la derecha para mover la cuenta que va más abajo. Cada una a su color.','Cada seis aciertos las ranuras cambian de lugar. No te confíes.'],
   ok:['¡Perfecto, a su ranura!','Ordenadísima. Me das envidia.','Así se hace.'],
   bad:['¡Esa no era! Jajaja.','La cuenta rosada quería ir con las rosadas…','Mira bien las ranuras antes de que caiga.'],
   win:['¡Estuche completo! Veinticuatro cuentas en su lugar. Qué paz.']},
 match3:{intro:['La dulcería se derritió y todo quedó revuelto.','Desliza un dulce para hacer filas de tres. Si haces cuatro, explota toda la línea.','Tienes pocos movimientos. Piensa antes de deslizar… o no, a veces la suerte ayuda.'],
   ok:['¡Qué rico combo!','Eso estuvo delicioso.','¡Cascada de chocolates!'],
   bad:['Ese cambio no hace nada. Jeje.','Los chocolates no se dejan.'],
   win:['¡Chocolatería salvada! Me guardé un bombón. No le digas a nadie.']},
 sokoban:{intro:['La rata necesita llevar los quesos a su lugar, pero solo puede empujar.','Si un queso queda contra una pared o una esquina, ya no sale de ahí.','Para eso está el botón de deshacer. Yo lo usé como cuarenta veces.'],
   ok:['¡Queso en su sitio!','La rata te ama.'],bad:['Ese no se mueve. Jaja.'],
   win:['¡Todos los quesos en su lugar! La rata organizó una fiesta.']},
 pipes:{intro:['Se enredó el hilo del bordado de la gorra.','Toca cada pieza para girarla y conéctalas todas con la aguja del centro.','Empieza por las esquinas: solo tienen una forma correcta.'],
   ok:['¡Ya brilla otra parte!'],bad:[],win:['¡Bordado perfecto! Esa gorra va a quedar divina.']},
 monkeys:{intro:['Los monitos del ártico tienen hambre y empezó a nevar plátanos.','Arrastra el dedo para mover al mono. Atrapa los plátanos y esquiva los copos y carámbanos.','El plátano dorado te da un escudo. Vale oro, literal.'],
   ok:['¡Ñam!','Ese mono está gordito de felicidad.','¡Escudo activado!'],
   bad:['¡Copazo en la cara! Jajaja.','El mono se congeló un poquito.','Esquiva, esquiva…'],
   win:['¡Monos llenos! Están bailando de felicidad sobre el hielo.']},
 watersort:{intro:['Se mezclaron todos los slimes de colores.','Vierte un slime solo sobre su mismo color o en un tubo vacío.','Deja siempre un tubo libre. Créeme.'],
   ok:['¡Tubo completo!'],bad:['Ahí no cabe. Jeje.'],win:['¡Cada slime en su tubo! Pegajoso pero ordenado.']},
 rhythm:{intro:['El flan crujiente solo sale bien si lo haces con ritmo.','Toca cada carril justo cuando la miga cruza la línea.','Necesitas acertar siete de cada diez. Siente la música.'],
   ok:[],bad:[],win:['¡Qué ritmo! El flan quedó crujiente por fuera y suave por dentro.']},
 breakout:{intro:['Unas máscaras traviesas se apoderaron del salón.','Arrastra la barra y suelta para lanzar la bola. Rompe todas.','Atrapa los poderes que caen: amarillo agranda la barra, azul da más bolas y rosado una vida.'],
   ok:['¡Poder conseguido!','¡Bien atrapado!'],bad:['¡Se te fue la bola! Jajaja.','La bola se fue de vacaciones.'],
   win:['¡No quedó ni una máscara! El salón vuelve a ser nuestro.']},
 minesweeper:{intro:['Una sandía gigante llena de semillas escondidas.','Los números dicen cuántas semillas hay alrededor. Mantén pulsado para poner bandera.','Tienes un escudo que te salva de la primera semilla. Úsalo bien.'],
   ok:[],bad:['¡Semilla! Menos mal que tenías escudo.','Crunch. Esa era una semilla. Jaja.'],win:['¡Sandía limpia! Ahora sí, a comer.']},
 nonogram:{intro:['La toalla tiene un dibujo escondido en píxeles.','Los números dicen cuántos cuadros seguidos hay en cada fila y columna.','Empieza por los números grandes. Los verdes ya están listos.'],
   ok:[],bad:[],win:['¡Apareció el dibujo! Eres una artista del píxel.']},
 g2048:{intro:['Los lingotes de oro se fusionan cuando son iguales.','Desliza para moverlos todos. Llega a un lingote de 512.','Consejo de ratón: deja el más grande en una esquina y no lo muevas de ahí.'],
   ok:[],bad:['Sin movimientos… jaja, ups.'],win:['¡Lingote de 512! Somos ricos. Bueno, tú.']},
 dial:{intro:['Una nevera de limonada con tres candados y acertijos de limones. Mis favoritas.','Lee las pistas, gira el dial y prueba la combinación.','Si el segundo número es x, piensa qué sería el primero.'],
   ok:[],bad:['Click… no. Esa no era. Jeje.','La caja se ríe de ti. Yo también, un poquito.'],win:['¡Clac! La caja se abrió. Eres toda una ladrona de guante blanco.']},
 shield:{intro:['¡Se acercan ataques desde todas las direcciones!','Cuando veas el círculo rosado, toca hacia ese lado para girar tu escudo.','Bloquea suficientes y el pueblo estará a salvo. Valor, heroína.'],
   ok:['¡Bloqueado!','Escudo de acero. Bueno, de cartón, pero funciona.','¡Nadie pasa!'],
   bad:['¡Ay! Por el otro lado. Jajaja.','Te dieron en la retaguardia.','El escudo miraba para el otro lado.'],
   win:['¡Resististe todos los ataques! Serías la mejor guardiana del castillo.']},
 flow:{intro:['El antifaz de sueños necesita unir sus colores.','Une cada pareja de puntos con una línea, sin cruzarlas, y llena todas las casillas.','Son tres niveles. Cada uno un poquito más grande.'],
   ok:['¡Nivel superado!'],bad:[],win:['¡Antifaz completo! Esta noche vas a soñar bonito.']},
 simon:{intro:['La ocarina recuerda una melodía antigua.','Escucha y repite las notas en orden. Cada ronda agrega una.','Puedes pedirme que la toque otra vez, pero solo unas pocas veces.'],
   ok:[],bad:['Esa nota desafinó. Jajaja.','Mis orejas… digo, casi.'],win:['¡Melodía perfecta! Hasta el bosque se quedó en silencio para escucharte.']},
 ice:{intro:['Hoy eres un pingüino. Sí, un pingüino. Con gorro y todo.','Sobre el hielo solo te detienes al chocar con una roca o el borde. Llega al agujero de pesca. Son tres lagos.','El hielo se agrieta por donde pasas. A la tercera pasada se rompe y el pingüino se baña. Y hay límite de movimientos. Bienvenida al ballet sobre hielo.'],
   ok:['¡Nivel superado!'],bad:['Resbalón. Jeje.'],win:['¡Dominaste el hielo! Ni un pingüino lo hace mejor.']},
 story:{intro:['Hoy te toca un libro, y tú decides lo que pasa.','Pasa las páginas a tu ritmo con «Siguiente». Cada decisión cambia lo que viene, y algunas no se notan hasta el final.','Cuando haya que ser rápida, te aviso antes. Lee con calma.'],
   ok:[],bad:[],win:['Qué bonito final. Me dio sentimiento. Fue el polvo. Era polvo.']},
 wordle:{intro:['Adivina la palabra secreta de la isla.','Verde: letra en su lugar. Amarillo: está, pero en otro sitio. Gris: no está.','Tienes seis intentos. Piensa como un búho de museo.'],
   ok:[],bad:[],win:['¡Esa era! Pues sí, sabes muchísimo de la isla.']},
 finale:{intro:['Llegamos al último día. La isla te tiene tres pruebas.','Pesca, gatitos y dulces. Si superas las tres, te llevas el último premio.','Yo voy a estar aquí, riéndome si fallas. Con cariño.'],
   ok:['¡Prueba superada!','¡Eso!'],bad:['Jajaja, casi.'],win:['¡Lo lograste todo! Veinticuatro días… estoy muy orgulloso de ti.']},
 fishing:{intro:[],ok:[],bad:[],win:[]},
 epic:{intro:[],ok:['¡Eso!','Así se salva la Navidad.','¡Bien, heroína!'],bad:['Jajaja, Don Escarcha se está riendo también.','Uy. Respira, que esto es largo.','Casi, casi.'],win:['Salvaste la Navidad. Y mi corazón de ratón, también.']}
};
window.PUNISH={catcats:{goal:78},runner:{goal:1200,hard:true},darkmaze:{ghosts:4,lives:3},dnd:{hard:true},beads:{goal:28},match3:{goal:1500},monkeys:{goal:36},rhythm:{need:.74},breakout:{lives:3},minesweeper:{shields:0},simon:{len:10},wordle:{tries:5},shield:{goal:42,lives:3}};
/* Eventos que DonaRta observa. Cada frase sale una sola vez en toda la aventura. */
(function(){const D=window.DLG;
D.catcats.ev={
 start:['Ya empezó. Yo cuento las pegatinas, tú atrapa gatos.','Ojos abiertos, Pokiesota. Estos gatos son rapidísimos.','Mírala, concentrada. Qué miedo.'],
 hit:[d=>`Van ${d.score}. Yo llevo la cuenta, por si acaso.`,'Ese gatito ni lo vio venir.','¡Atrapado! Su cara de sorpresa no tiene precio.','Rápida como un ratón. Bueno, casi.',d=>`${d.score} pegatinas. Yo con ${d.score} ya me cansaba.`,'Muy bien. Los gatitos ya te tienen miedo.','Ese tenía cara de llamarse Michi.','Otra más para el álbum.'],
 gold:['¡El dorado! Tres pegatinas de una. Qué ojo.','¡Gato de oro! Ese aparece poquito, eh.','¿Viste su coronita? Era el rey de las cajas.','¡Dorado atrapado! Me dio envidia.'],
 dog:['¡Jajaja, era el perro! Te dije que no lo tocaras.',d=>`El perro te quitó tres. Te quedan ${d.score}. Jejeje.`,'Ese perro ahora te sigue mirando feo.','Pobre perro. Bueno, pobre tú.','¿Otra vez el perro? Creo que te cae bien.','El perro dice "grr". Yo digo "jajaja".'],
 fakedog:['¡Jajaja! Era un perro disfrazado. Te dijo «miau» y le creíste.','Ese «miau» sonaba muy grave, ¿no te pareció?','Perro con orejitas de gato. El disfraz más viejo del reino.','Te engañó un perro. Lo voy a escribir en mi diario.'],
 wake:['¡Lo despertaste! Ahora atrápalo antes de que se esconda.','Shhh, estaba soñando con atún.','Se despertó de mal humor. ¡Rápido!'],
 sleepy:['¡El dormilón! Dos pegatinas por madrugarlo.','Lo agarraste en piyama. Qué cruel. Me encanta.'],
 combo:[d=>`¡${d.n} seguidos! Estás en racha.`,'¡Racha! Cada gatito vale más ahora.','Seis seguidos. Ok, ya no me estoy riendo.'],
 combo2:['¡Doce seguidos! ¿Quién eres y qué hiciste con la Pokiesota?','Doce. DOCE. Necesito sentarme.'],
 combolost:[d=>`Tocaste una caja vacía y se rompió tu racha de ${d.n}. Jeje.`,'Ahí no había nada. La racha se fue.'],
 escape:['Se te están escapando. Cuatro seguidos, Pokiesota.','Los gatitos se ríen desde sus cajas.','¿Estás jugando o mirando el techo?'],
 half:[d=>`Mitad del camino: ${d.score} de ${d.goal}. Quedan ${d.time} segundos.`,'Vas por la mitad. Ahora viene lo difícil: se esconden más rápido.'],
 time10:[d=>`¡Diez segundos! Te faltan ${d.left}.`,'¡Diez segundos! Corre, corre.','El reloj no perdona. Yo tampoco.']};
D.runner.ev={start:['¡A correr! El hámster ya calentó.','Tres, dos, uno… ¡hámster!','Corre como si te persiguiera el perro del día uno.'],zone:[d=>`¡Has llegado a ${d.z}!`,d=>`Bienvenida a ${d.z}. Cuidado, aquí cambian las cosas.`,d=>`${d.z}. Qué bonito. Qué peligroso.`],cp:[d=>`Punto de control: ${d.m} metros. Si caes, vuelves aquí.`,d=>`${d.m} metros guardados en mi libreta.`,'Bandera verde. Tu progreso está a salvo.'],star:['¡Estrella! Eres invencible por un ratito.','Brillas tanto que me encandilas.'],dbl:['¡Doble salto! Elegante.','Ese doble salto tuvo estilo.'],hit:['¡Pum! Directo a la roca.','El hámster vio estrellitas.','Ay, sus cachetitos.'],seed10:['¡Diez semillas! Vida extra.','Semillas para todo el invierno.'],half:[d=>`¡${d.m} metros! Ya vas por la mitad.`]};
D.dnd.ev={
 crit:['¡VEINTE NATURAL! Hasta yo grité. Bueno, chillé.','¿Otro crítico? Muéstrame esos dados. Están cargados, ¿cierto?','Crítico. El monstruo va a necesitar terapia.','Ese crítico lo voy a enmarcar.'],
 fumble:[d=>`¿Un uno? Jajaja. Te pegaste tú sola: -${d.n}. Lo vi todo.`,'Pifia. Se te resbaló la espada y casi me das a mí.','Un uno natural. Los dados te odian. Yo no, yo solo me río.'],
 miss2:[d=>`${d.n} fallos seguidos. ¿Estás apuntando con los ojos cerrados?`,'Otra vez al aire. El aire ya está muy herido.','¿Sabías que se puede usar el hechizo? Siempre pega. Digo, nada más.'],
 overkill:[d=>`Le hiciste ${d.n} de daño de más. Pobrecito. Bueno, no tan pobrecito.`,'Eso fue excesivo. Me encantó.'],
 lucky:[d=>`Le queda ${d.hp} de vida. Uno más y… o puedes hablarle. Tú decides, aventurera.`,'Está en las últimas. Ahora hablarle tiene más sentido.'],
 plea:['¡Te está suplicando! ¿Lo perdonas o lo rematas? Te estoy mirando…','Ay, mira esa carita. Esta decisión importa.'],
 spared:['Lo perdonaste. Qué blandita. Me gusta.','Perdonar también es de héroes. Y da regalos, por lo visto.'],
 finished:['Sin piedad. Me das un poquito de miedo.','Lo remataste. Anoto en mi libreta: «no hacer enojar a Pokiesota».','Implacable. Ni Don Escarcha es tan frío.'],
 talkwin:['¿Lo convenciste hablando? Qué labia. Así me convenciste a mí también.','Ganaste con palabras. La diplomacia navideña existe.'],
 talkok:['Lo dejaste confundido. A mí me pasa todo el tiempo contigo.'],
 talkfail:['Jajaja. No te creyó nada. Y ahora está furioso.','Fallaste la persuasión. Prueba cuando le quede menos vida.'],
 gift:['¿Le diste TU poción al enemigo? Eso es lo más loco y tierno que he visto.','Curaste al monstruo y se rindió. Esta estrategia no la enseñan en ninguna escuela.'],
 giftweird:['¿Curaste a un enemigo sano? ¿Estás bien? ¿Necesitas agua?','Le regalaste vida a quien te quiere pegar. Muy navideño. Muy raro.'],
 waste:[d=>`Te tomaste la poción casi con la vida llena. Desperdiciaste ${d.n}… bueno, fue lo único que curó.`,'¿Poción con la vida llena? Te vi. No digas nada.'],
 lowheal:['Bien pensado. Ibas por un hilito.'],
 low:[d=>`Te ${d.hp===1?"queda":"quedan"} ${d.hp} de vida. Esto se puso feo. ¿Poción? ¿Defender? ¿Rezar?`,'Estás en rojo. Yo ya me estoy tapando los ojos.'],
 ignored:[d=>`Te avisó que venía fuerte y no te defendiste: -${d.n}. Jajaja, el letrero estaba ahí.`,'¿No leíste el letrero de arriba? Decía clarito «golpe fuerte».'],
 blocked:['¡Bloqueado! Así se lee al enemigo.','Defensa perfecta. Leíste su movimiento como un libro.'],
 regen:['La gelatina se regeneró. Es como pelear contra un postre infinito.'],
 stolen:['¡Te robó una poción en tu cara! Yo no hubiera dejado. Bueno, sí.'],
 helped:['¡El duende que perdonaste vino a salvarte! ¿Ves? Ser buena paga.'],
 perfect:['¿Ganaste sin recibir ni un golpe? Revisaré tus dados. Algo huele a trampa.','Cero daño. Ok, ¿quién te está ayudando? Mira a la cámara.'],
 pacifist:['Los perdonaste a todos. El reino entero va a cantar canciones sobre ti.'],
 ruthless:['No perdonaste a nadie. Recuérdame nunca deberte dinero.'],
 mixed:['Perdonaste a unos y a otros no. Justa y peligrosa. Mi tipo de aventurera.']};
D.shield.ev={b10:['¡Diez bloqueos! El escudo está calentito.','Diez. Nadie pasa por aquí.'],b20:['¡Veinte! Ya casi.'],hit:['Te dieron por la espalda. Jaja.','Por el otro lado, por el otro.']};
D.match3.ev={line:['¡Línea explosiva!','¡Cuatro seguidos! Boom.'],cascade:['¡Cascada! Esos puntos cayeron solos.','Combo en cadena. Así me gusta.'],few:[d=>`Quedan ${d.m} movimientos. Piensa bien.`]};
D.monkeys.ev={gold:['¡Plátano dorado! Escudo puesto.','Ese plátano brillaba como tú.'],hit:['¡Copazo! Jajaja.','El mono se congeló un poquito.'],half:[d=>`${d.n} plátanos. Los monos aplauden.`]};
D.beads.ev={shuffle:['¡Las ranuras cambiaron! Mira bien.','Te las moví. Yo no fui. Bueno, sí.'],wrong:['Esa cuenta se fue a la ranura equivocada.','Color equivocado. Jeje.']};
D.breakout.ev={power:['¡Poder atrapado!','Eso te va a servir.'],lost:['Se fue la bola. Jajaja.','La bola se fue a tomar café.'],half:['Ya rompiste la mitad. Las máscaras tiemblan.']};
D.darkmaze.ev={key:['¡La llave! Ahora busca la jaula.','Bien. Ahora con cuidado, que te oyen.'],near:['Shhh… hay una sombra muy cerca.','Siento algo frío detrás de ti.'],hurt:['¡Te tocó una sombra! Qué escalofrío.','Las púas no perdonan.']};
D.wordle.ev={row:[d=>d.g>=3?`¡${d.g} verdes! Ya casi la tienes.`:d.g?`${d.g} verde${d.g>1?'s':''}. Algo es algo.`:'Ni una verde. Jajaja.']};
window.GEN={
 ok:['Bien.','Eso.','Así se hace.','Muy bien, sigue.','Te estoy viendo y me gusta.','Hmm, nada mal.','Correcto. Qué rabia.','Bien jugado, aventurera.'],
 bad:['Jeje.','Uy.','Jajaja, perdón.','Eso no.','Casi.','Lo vi todo.','Respira.','Se te fue esa.'],
 streakbad:['Tres seguidas… jajaja, respira.','Ok, ya me reí suficiente. Bueno, casi. Inténtalo otra vez; esta vez te miro en silencio.','Psst… por un queso te ayudo. Piénsalo.','¿Y si me sobornas con un queso? Digo, nada más.','Así no, Pokiesota. Así no.'],
 streakgood:['Cinco seguidas. Estás en racha.','Imparable. Me estás asustando.','¿Quién te enseñó a jugar así?']};
window.BRIBE={ice:{o:{bonusMoves:3},d:'tres movimientos extra'},catcats:{o:{time:52},d:'12 segundos extra'},runner:{o:{lives:5},d:'dos vidas extra'},darkmaze:{o:{lives:6,ghosts:2},d:'más vidas y una sombra menos'},dnd:{o:{potBonus:2},d:'dos pociones extra'},beads:{o:{lives:5},d:'dos vidas extra'},match3:{o:{moves:28},d:'seis movimientos extra'},monkeys:{o:{lives:6},d:'dos vidas extra'},rhythm:{o:{need:.62},d:'una meta más baja'},breakout:{o:{lives:6},d:'dos vidas extra'},minesweeper:{o:{shields:2},d:'un escudo más'},simon:{o:{len:8},d:'una nota menos'},wordle:{o:{tries:8},d:'dos intentos extra'},shield:{o:{lives:6},d:'dos vidas extra'},g2048:{o:{goal:256},d:'una meta de 256'},memory:{o:{errors:16},d:'más errores permitidos'}};
})();
/* Misiones: cada día alguien del reino pide ayuda */
window.QUEST={
 1:[['Abuela Gata','¡Ay, Pokiesota! Mis nietos se escondieron en las cajas de regalo y no quieren salir. Si no los junto antes de la cena, se comen el pavo crudo.'],['Abuela Gata','Cuidado: el perro del vecino también se metió en las cajas. Y aprendió a decir «miau».']],
 2:[['Entrenador Ardilla','¡La Gran Maratón Navideña está por empezar! Si nuestro hámster gana, el pueblo tendrá semillas todo el invierno.'],['Entrenador Ardilla','Son cuatro paisajes. El último es la Cumbre de Caramelo. Nadie ha llegado hasta allá… sin llorar.']],
 3:[['Búho Guardián','Uuu… el gato negro se perdió en el Laberinto de las Sombras. Sus maullidos se oyen cada noche.'],['Búho Guardián','Una llave dorada abre su jaula. Pero las sombras odian la luz de tu linterna. Uuu.']],
 4:[['Caballero Retirado','Mis rodillas ya no sirven para aventuras, jovencita. Toma mis dados: tres monstruos bloquean el camino al festival.'],['Caballero Retirado','Un consejo de viejo: no todos los monstruos quieren pelear. Algunos solo necesitan… cariño. O un golpe. Depende.']],
 5:[['Don Quesito','¡Socorro! Me quedé atrapado en la nevera, entre el queso y la gelatina… y la puerta quedó mal cerrada.'],['Don Quesito','¡Me estoy derritiendo! Si no salgo pronto, me convierto en charquito. Mira la barra de temperatura.']],
 6:[['Hada Costurera','Se me rompió el estuche de cuentas mágicas y ahora llueven por todo el taller.'],['Hada Costurera','Cada cuenta tiene que volver a su ranura de color. Si se mezclan… los vestidos de Navidad saldrán horribles.']],
 7:[['Osito Pastelero','¡Pokiesota! El horno abuelo tuvo hipo y derritió todas las bandejas de la Gran Caja de Bombones.'],['Osito Pastelero','Ven rápido, que la campana del festival no espera a nadie. Ni a los osos.']],
 8:[['Rata Exploradora','Mis quesos para la fondue navideña rodaron por toda la cueva. Solo los puedo empujar, nunca jalar. Es una maldición familiar.'],['Rata Exploradora','Si un queso se atasca en una esquina, se queda ahí para siempre. Usa el botón de deshacer sin vergüenza.']],
 9:[['Sastre Topo','Un gato travieso se metió a mi taller y enredó todo el hilo de la gorra.'],['Sastre Topo','Y lo peor… todavía anda por ahí. De vez en cuando gira una pieza solo para molestar.']],
 10:[['Mono Jefe','¡Pokiesota! La Nube Granizera nos rompió el globo encima del hielo y se nos están cayendo todos los plátanos del invierno.'],['Mono Jefe','Titi es rápido, pero necesita que alguien le diga para dónde correr. Ven, que la nube sigue de mal genio.']],
 11:[['Bruja Slime','Jijiji… mezclé mis pociones de slime y ahora es un desastre pegajoso de siete colores.'],['Bruja Slime','Sepáralas por color o mi caldero va a explotar en Navidad. Otra vez.']],
 12:[['Chef Galleta','El flan crujiente del festival solo sale bien si lo horneas con ritmo perfecto.'],['Chef Galleta','Siente la música. Si fallas mucho, sale un flan aguado y la alcaldesa llora.']],
 13:[['Alcalde del Salón','Unas máscaras traviesas se apoderaron del salón de baile y no dejan que empiece la fiesta.'],['Alcalde del Salón','Rómpelas todas con la bola mágica. Atrapa los poderes que suelten.']],
 14:[['Granjera Sandía','Esta sandía gigante es para la cena, pero está llena de semillas escondidas.'],['Granjera Sandía','Los números te dicen cuántas semillas hay alrededor. Si muerdes una… crunch.']],
 15:[['Pintora Pixel','Pinté un dibujo en la toalla y la lluvia lo borró. Solo quedaron los números.'],['Pintora Pixel','Si sigues los números de cada fila y columna, el dibujo vuelve a aparecer.']],
 16:[['Banquero Pingüino','¡Mi bóveda de oro se desordenó! Necesito un lingote de 512 para el regalo del rey.'],['Banquero Pingüino','Y cuidado: un duende se cuela de vez en cuando y deja lingotes donde no debe.']],
 17:[['Detective Hurón','Esta caja fuerte tiene TRES cerraduras. Dentro está la última pista del regalo de hoy.'],['Detective Hurón','Cada cerradura tiene su acertijo. Piensa como detective: lápiz, papel y paciencia.']],
 18:[['Capitana Ardilla','¡El castillo está bajo ataque! Flechas y bolas de fuego desde los cuatro lados.'],['Capitana Ardilla','Tú tienes el escudo más valiente del reino. Gíralo hacia donde aparece el círculo rosado.']],
 19:[['Hada de los Sueños','El antifaz de los sueños perdió sus colores. Sin él, nadie en el pueblo podrá soñar bonito esta Navidad.'],['Hada de los Sueños','Une cada pareja de colores sin cruzar las líneas. Son tres niveles. El último es enorme.']],
 20:[['Espíritu del Bosque','Los abetos se durmieron con la primera nevada, Pokiesota. Si nadie toca la Canción del Deshielo, duermen hasta marzo.'],['Espíritu del Bosque','La ocarina de piedra está en el claro. Ven, y trae buen oído.']],
 21:[['Pingüino Patinador','¡Qué hambre! Los agujeros de pesca del lago están llenos de pescado, pero el hielo es tan resbaloso que no llego a ninguno.'],['Pingüino Patinador','Préstame tus deditos: tú me guías y yo me deslizo. Son tres lagos. En el último me caí siete veces.']],
 23:[['Búho del Museo','Uuu… alguien borró el nombre de mi pieza favorita del museo de la isla.'],['Búho del Museo','Es una palabra de cinco letras. Si la adivinas, te cuento un secreto del regalo.']]
};

(function(){const D=window.DLG;
D.rushhour.ev={hot:['¡Se está derritiendo! Rápido, Pokiesota, que huele a crispeta.','El queso está sudando. Bueno, derritiéndose. Es lo mismo.']};
D.pipes.ev={mischief:['¡El gato giró una pieza! Ese gato no tiene vergüenza.','Otra vez el gato. Ya lo vi, está detrás del sofá.','El gato dice que lo hizo sin querer. Mentira.','¿Viste? Una pieza se movió sola. Bueno, sola no: gato.']};
D.g2048.ev={mischief:['El duende dejó un lingote de más. Qué generoso. Qué molesto.','¡Duende a la vista! Dejó su regalito.']};
D.dial.ev={};
})();
/* Trampas de DonaRta cuando ya casi ganas (una vez por día) */
window.PRANKS={
 catcats:['¡Me metí en las cajas! Ya ibas a ganar y me dio envidia. Si me tocas, pierdes cinco. Jijiji.','Sorpresa: ahora hay un ratón con gorro en las cajas. Ese soy yo. No me toques, que no soy gato.'],
 runner:['¡Sorpresa! Puse una roca, un pozo y un pájaro juntos. Ya casi llegabas… jajaja.','El último tramo lo decoré yo. Con obstáculos. Feliz Navidad.'],
 beads:['¡Moví todas las ranuras y aceleré las cuentas! Ya casi terminabas. Jajaja, perdón. No, mentira, no perdón.','Shhh. Le di una patadita al estuche. Ahora todo está en otro lugar.'],
 match3:['Revolví todos los chocolates y me comí un movimiento. Ñam. Ya casi ganabas, ¿no?','Ay, me tropecé con la mesa de los chocolates. Todo cambió de lugar. Jejeje.'],
 breakout:['¡Pegué cinco máscaras nuevas con pegante! Ya casi rompías todas. Jajaja.','Ups, traje más máscaras de la bodega. Pensé que te gustaban.'],
 shield:['¡Contraté cuatro flechas extra! Desde todos los lados. Jajaja, ya casi ganabas.','Le dije a los arqueros que tiraran todo junto. Por diversión. Mía.'],
 monkeys:['¡Tormenta de copos! Fui yo. Ya casi llenabas a los monos. Jijiji.','Sacudí la nube. Llueven copos. Ahora sí es una tormenta digna de leyenda.'],
 darkmaze:['¡Cambié al gato de jaula! Ya lo tenías… jajaja. Ahora está más lejos. Sigue la luz rosada.','Psst… el gato no está donde lo dejaste. Le pagué con queso para que se moviera.'],
 dnd:['Ups… se me cayó una poción encima del enemigo. Ya casi lo vencías. Jajaja, qué torpe soy.','Le di una curita al monstruo. Me dio penita. Bueno, me dio risa.'],
 g2048:['¡Te dejé dos lingotes de regalo! Justo cuando ibas tan bien. Jajaja.','Llené un poquito el tablero. Para que no te aburras.']};
(function(){const D=window.DLG;
D.rushhour.ev=Object.assign(D.rushhour.ev||{},{move:[d=>`Movimiento ${d.n}. El mínimo es ${d.min}. Yo solo digo.`,'Ese bloque te miró feo cuando lo moviste.','Buen movimiento. Creo. No sé. Sigue.','¿Estás segura? El queso dice que no.'],over:[d=>`Llevas ${d.n} movimientos y el mínimo era ${d.min}. Jajaja, vas de paseo.`,'Vas por el doble del mínimo. El queso ya se resignó.'],lvl2:['Nivel 2. Aquí la gente llora. Yo lloré.','Este nivel lo diseñó un pingüino malvado.']});
D.sokoban.ev={push:['Empujaste el queso. La rata aplaude.','Queso empujado. Muy bien, muy bien.','Ese queso rueda con estilo.'],placed:['¡Queso en su sitio! La rata hizo un bailecito.','Uno menos. La fondue se acerca.'],corner:['Uy… ese queso quedó en una esquina. De ahí no sale ni con oración. Deshacer, deshacer.','Ese queso está atrapado para siempre. Bueno, hasta que deshagas.'],undo:['Deshacer: el botón de la gente sabia. Y de la gente que se equivoca.','Volvemos en el tiempo. Como en las películas.','Otra vez deshacer. No te juzgo. Bueno, un poquito.']};
D.pipes.ev=Object.assign(D.pipes.ev||{},{half:['Ya brilla la mitad del bordado.','Vas bien. El sastre topo ya dejó de llorar.'],almost:['¡Casi todo conectado! Que no aparezca el gato… ojalá.','Faltan poquitas. El gato está mirando.']});
D.watersort.ev={wrong:['Ahí no se puede. El slime se ofendió.','Los slimes no se mezclan. Son muy racistas de color.','Ese tubo dijo que no.'],tube:['¡Tubo completo! Brilla bonito.','Un color listo. La bruja te aplaude con sus verrugas.'],undo:['Deshacer otra vez. El slime se ríe.','La bruja dice que deshacer es de cobardes. Yo digo que es de listas.'],stuck:['Mmm… ¿y ahora qué? Usa el tubo vacío.']};
D.rhythm.ev={streak:['¡Diez seguidas! El chef está llorando de emoción.','Qué ritmo, mi reina. ¿Bailas así en la casa?'],miss:['Fallaste cinco. El flan se está desinflando.','Jajaja, te perdiste. Escucha el bombo.'],half:['Mitad de la canción. Lo que viene es más rápido. Avisada quedas.']};
D.minesweeper.ev={flag:['Bandera puesta. Ojalá tengas razón.','Muy segura con esa bandera. Veremos.'],big:['¡Se abrió un montón! Qué satisfacción.','Eso fue un buen hueco. La granjera aplaude.'],shield:['¡El escudo te salvó! Tenías una semilla debajo del dedo.']};
D.nonogram.ev={row:['¡Fila completa! Se pone verde y todo.','Otra línea lista. El dibujo empieza a aparecer.','Así se pinta, artista.']};
D.g2048.ev=Object.assign(D.g2048.ev||{},{m64:['¡Lingote de 64! Ya tienes para un chocolate.'],m128:['¡128! El banquero pingüino se pone nervioso.'],m256:['¡256! Mitad del camino. No lo sueltes de la esquina.'],undo:['Deshacer. El duende se ríe desde la bóveda.'],full:['El tablero está lleno. Esto se puso feo. Jajaja.']});
D.dial.ev={wrong:[d=>`Intento ${d.n}. La caja sigue cerrada y el detective bosteza.`,'Click… no. La caja se burla de ti.','Combinación equivocada. ¿Hiciste las cuentas o adivinaste?'],two:['¡Dos de tres! Estás a un número de la gloria.','Casi. Uno de los tres está mal. ¿Cuál será?']};
D.flow.ev={pair:['¡Pareja unida!','Otro color en su lugar. Qué bonito.','Ese camino quedó perfecto.'],cut:['Cortaste otra línea. Las líneas también sienten.']};
D.simon.ev={round:[d=>`Ronda ${d.k}. La melodía crece. Tus nervios también.`,d=>`${d.k} notas. El espíritu del bosque te está escuchando.`],replay:['¿Otra vez? Bueno, la toco. Pero te cobro.','Repetición. No le digas al espíritu que no te acordabas.'],wrong:['Desafinaste. Hasta el búho se tapó las orejas.','Esa nota no era. Jajaja.']};
D.ice.ev={thin:['Crac. Ese hielo ya tiene dos grietas. Si vuelves a pasar, tu pingüino aprende a nadar.','Ojo con las grietas dobles. El hielo te está mirando feo.','Pasaste otra vez por ahí. El hielo dijo «una más y me rompo».'],fall:['¡Al agua! Jajaja. El pingüino salió temblando y me pidió una toalla.','¡Crac y splash! Te dije que el hielo tenía grietas. Te lo dije con cariño. Y con risa.'],limit:['Se acabaron los movimientos. El pingüino se acostó en el hielo y se negó a seguir.'],almost_limit:['Te quedan dos movimientos. Dos. Piensa como pingüino: frío y calculador.','Dos movimientos más y el pingüino se cansa. Sin presión. Mucha presión.'],long:[d=>`¡${d.n} casillas de un solo resbalón! Ese pingüino es profesional.`,'Wiiiii. El hielo se agrietó todo por donde pasaste.','Qué velocidad. El hielo crujió de miedo.'],dive:['¡Clavado perfecto! Directo al barra de mantequilla. Un diez del jurado.','¡Splash! El pingüino ya está comiendo pescado.'],bump:['¡Bonk! El pingüino se dio contra la roca. Jajaja.','Ahí no hay camino, mi reina. El pingüino tiene un chichón.','Choque. El pingüino vio estrellitas.','El pingüino dice que esa roca no estaba ahí. Sí estaba.'],slide:['Wiii… resbalando.','Patinas mejor que el pingüino. Él no lo sabe.'],far:['Llevas muchos movimientos. ¿Estás dando la vuelta al lago?']};
D.wordle.ev=Object.assign(D.wordle.ev||{},{short:['Faltan letras. Son cinco, contaste bien?','Cinco letras, mi reina. Cin-co.']});
})();

/* ===== Aventura 3D · Día 6 ===== */
(function(){
window.DLG.adv6={intro:['Hoy hay una aventura de verdad, en 3D, con tu propio personaje.','Explora, salta, empuja cajas y habla con la Hada. Con mucha purpurina, como debe ser.'],
 win:['¡Estuche completo! Eso fue digno de una heroína de leyenda. Con capucha de gato, eso sí.'],
 ev:{bead:['¡Un cartucho! Brilla casi tanto como tú. Casi.','Otra más. El búho coleccionista del pueblo estaría orgulloso.','Esa estaba escondida. Tienes ojo de detective. O suerte. Probablemente suerte.','Vas bien. No te lo digo mucho porque se te sube a la cabeza.','Cartucho recogido. El museo del búho la habría querido.','¡Tururú tururú! Sonido de cofre abierto. Imagínalo.'],
  drawer_found:['¡Estaba en el cajón! El lugar más obvio del reino, y por eso nadie lo revisa.'],drawer_empty:['Cajón vacío. Solo hay hilo, un botón y una galleta de 2019.','Nada. Bueno, una media sin par. Sigue buscando.','Vacío. Como mi nevera los domingos.'],
  cushion_found:['¡Debajo del cojín! El lugar donde se esconde todo lo importante. Y lo perdido.'],cushion_empty:['Debajo del cojín solo había una moneda de 1987 y migas de sospechosa procedencia.','Nada aquí. Pero el sofá está comodísimo. No te quedes dormida.'],
  cat_tired:['¡El gato se cansó! Ahora, rápido, antes de que recupere el aliento.','Botones está jadeando. Es tu momento. Sin crueldad, eh.'],
  push:['Empujando cajas como en un templo antiguo. Solo falta la música dramática.','Fuerza de montaña detectada. Esos brazos no los entrené yo.'],high:['¡Qué altura! Desde ahí se ve mi casa. Bueno, mi ratonera.','Muy alto. No mires abajo. Ok, ya miraste.'],
  idle:['¿Estás pensando o te dormiste? Pregunto para saber si me como tu queso.','La aventura no se juega sola. Bueno, yo podría, pero me da pereza.','Hola, ¿hay alguien? Los cartuchos no se recogen con la mirada.'],
  time60:['¡Un minuto! Ahora sí corre. Corre como si hubiera rebajas.']}};
window.QUEST[6]=[['Hada Costurera','¡Pokiesota, qué bueno que llegaste! Pasó algo terrible en mi taller.'],['Hada Costurera','Entra, te cuento adentro. Y cuidado con el gato.']];
window.BRIBE.adv6={o:{time:540},d:'dos minutos extra'};
window.MTIPS=window.MTIPS||{};
})();

/* ===== Aventuras y juegos de mesa · días 9, 11, 14, 15, 16 y 19 ===== */
(function(){
const D=window.DLG,COM={time60:['¡Un minuto! Ahora sí corre. Corre como si hubiera rebajas.','Queda un minuto. Yo ya estoy sudando y no estoy haciendo nada.'],pullwall:['No hay espacio para jalar. Ni para respirar. Prueba desde otro lado.','Esa caja no se mueve por ahí. Las cajas son tercas, como cierta persona.'],idle:['¿Estás pensando o te dormiste? Pregunto para saber si me como tu queso.','La aventura no se juega sola. Bueno, yo podría, pero me da pereza.']};
D.adv9={intro:['Hoy toca plaza, nieve y una nube ladrona. Lo normal en este pueblo.'],win:['¡Gorra recuperada! El viento quedó tan avergonzado que ahora sopla bajito.'],
 ev:Object.assign({},COM,{thread:['¡Un hilo! Brilla más que mi futuro.','Otro hilo de colores. El topo va a llorar de felicidad.','Hilo recogido. Ya casi tienes para tejer una bufanda. O una red. Mejor una red.','¡Cuatro hilos! Ahora sí, a tejer.'],
  button_found:['¡El botón dorado! Estaba en la panza del muñeco. Los muñecos de nieve guardan secretos.'],snowman_empty:['Nada. Solo nieve y un muñeco que te mira con juicio.','Aquí no está. Pero el muñeco te guiñó un ojo. Creo.'],
  cloud_low:['¡La nube está bajando! Corre debajo y salta.','Mírala, bajó a chismosear. Es tu oportunidad.'],cloud_escape:['Se fue otra vez. La nube tiene más reflejos que yo.','Se escapó. Ni modo, vuelve a bajar. Las nubes son curiosas.'],
  gust:['¡Ventarrón! Agárrate la capucha.','Ráfaga de viento. Si sales volando, salúdame desde arriba.','El viento sopla de lado. Muy maleducado.']})};
D.adv11={intro:['Laboratorio de bruja. No toques nada que burbujee. Bueno, sí, pero con cuidado.'],win:['¡El Corazón del Océano! Hasta yo quiero apretarlo.'],
 ev:Object.assign({},COM,{take_ok:['Buena elección. O suerte. Veremos en el caldero.','Lo tienes. Llévalo al caldero sin tropezarte, por favor.'],take_hongo:['¿Un hongo apestoso? Huele a mis medias. No creo que sea parte del slime.'],take_pluma:['Una pluma de cuervo. Muy dramática. ¿Muy de la receta? Lo dudo.'],take_ojo:['¿Ojo de sapo? Te está mirando. Yo lo devolvería.'],take_queso:['¡MI QUESO NO! Bueno… si lo echas al caldero, nunca te lo perdono.'],
  brew_ok:['¡Bien! El caldero hizo «blub» de felicidad.','Correcto. La bruja asiente con cara de orgullo y un poquito de envidia.','Ingrediente aceptado. El caldero ya huele a mar.'],putback:['Lo devolviste a su sitio. Ordenada. Me gusta.'],blob:['¡Atrapado! Este pedacito de slime chilló como si fuera el jefe final. No lo era.','Uno menos. El slime pide clemencia.','¡Lo tienes! Está pegajoso, pero es tuyo.']})};
D.adv14={intro:['Granja, cuervos y sandías. Hoy eres granjera. Y espantapájaros. Las dos cosas.'],win:['¡Cosecha perfecta! Los cuervos se fueron a otra granja a llorar.'],
 ev:Object.assign({},COM,{seeds:['Semillas en mano. Ahora a sembrar, campesina de capucha.'],well:['Regadera llena. No la riegues sobre mí, por favor.'],harvest:['¡Una sandía! Pesa como mi conciencia.','Cosechada. Llévala a la carreta antes de que te la comas.'],deliver:['¡A la carreta! El mercado ya te está esperando.','Otra sandía en la carreta. La granjera hasta lloró. De felicidad, creo.'],
  crow:['¡Viene un cuervo! Corre hacia él antes de que pique.','Cuervo a la vista. Tiene cara de ladrón profesional.','Llegó otro cuervo. Estos tienen grupo de chat.'],crow_ate:['El cuervo picoteó la planta y se encogió. Mala noticia para la planta. Buena para el cuervo.','¡Ay! Le quitó un pedazo. Riega otra vez y no lo dejes volver.'],crow_scared:['¡Huyó! Se fue graznando insultos en idioma cuervo.','¡Fuera, cuervo! Así se hace.']})};
D.adv19={intro:['Esta noche arreamos ovejas soñadoras. Silencio… bueno, más o menos.'],win:['Todas duermen. Shh. Hasta las ovejas saben cuándo una misión terminó.'],
 ev:Object.assign({},COM,{sheep:['¡Una oveja dormida! Ya ronca. Qué ternura.','Otra al corral. Las ovejas te adoran. Bueno, te temen. Pero con cariño.','¡Esa entró solita! Bueno, la empujaste. Pero con estilo.'],nightmare:[d=>d.n>1?`¡Una pesadilla te tocó! Perdiste un corazón de sueño. Te quedan ${d.n}.`:null,d=>d.n===1?'¡Te queda un solo corazón! Rodea a las pesadillas por lejos: el corral es tu refugio, a él no se acercan.':null,'Te atrapó una pesadilla. Solo son nubes con mala actitud, pero duelen.']})};
D.words={intro:['Hoy toca juego de palabras. Yo solo sé decir «queso», así que te toca a ti.'],win:['¡Los tres espejos limpios! Vocabulario de reina.'],
 ev:{word:['¡Palabra encontrada! El espejo brilla.','Otra más. Tienes diccionario en la cabeza.','Esa estaba escondida. Bien visto.','El vapor retrocede. Te tiene miedo.'],bonus:['Palabra extra. Te regalaron diez segundos. Yo no te regalo nada, pero aplaudo.'],wordbad:['Eso no existe. Lo inventaste. Lo sé porque yo hago lo mismo.','El espejo dijo que no. Y el espejo nunca miente.'],hint:['Pista comprada. Veinte segundos menos. El conocimiento cuesta.','Otra pista. A este paso el espejo te va a cobrar arriendo.']}};
D.clue={intro:['Hoy eres detective. Yo soy tu asistente. Bueno, tu crítico.'],win:['¡Caso resuelto! Ahora sí te compro el sombrero de detective.'],
 ev:{clue:['¡Una pista! Anótala antes de que se te olvide. A mí ya se me olvidó.','Pista nueva. Tacha en la libreta lo que descarta.','Esto huele a resolución. O a chocolate de la cocina.']}};
Object.assign(window.QUEST,{
 9:[['Sastre Topo','¡Pokiesota! Algo terrible pasó en la plaza. Ven rápido, que el viento no espera.']],
 11:[['Bruja Slime','Jijiji… pasa, pasa, querida. El caldero ya está caliente.']],
 14:[['Granjera Sandía','¡Hola, Pokiesota! Necesito tu ayuda en la granja. Trae paciencia y piernas rápidas.']],
 15:[['Doña Espuma','Bienvenida a los baños termales. Cuidado con el vapor: se está comiendo las palabras.']],
 16:[['Don Pingo','Pokiesota, esto es un caso de máxima seguridad. Entra por la puerta de atrás.']],
 19:[['Hada de los Sueños','Shh… habla bajito, Pokiesota. El prado de los sueños está inquieto esta noche.']]});
Object.assign(window.BRIBE,{adv9:{o:{time:600},d:'dos minutos extra'},adv11:{o:{time:600},d:'dos minutos extra'},adv14:{o:{time:600},d:'dos minutos extra'},adv19:{o:{time:600,lives:5},d:'dos minutos extra'},words:{o:{time:420},d:'dos minutos extra'},clue:{o:{time:540},d:'dos minutos extra'}});
window.DLG.adv6.ev.pullwall=COM.pullwall;
})();

/* ===== Temáticas alineadas con los regalos ===== */
Object.assign(window.QUEST,{
 5:[['Don Quesito','¡Socorro! Soy un queso pegajoso y me quedé atrapado en la nevera, entre la gelatina y los yogures.'],['Don Quesito','¡Me estoy derritiendo! Si no salgo pronto, me convierto en fondue. Mira la barra de temperatura.']],
 6:[['Hada de los Juegos','¡Pokiesota! Mi estuche mágico de 24 ranuras guarda los cartuchos de juegos del reino… y anoche se abrió solo.'],['Hada de los Juegos','Entra al taller, te cuento adentro. Y cuidado con el gato: le encantan las cosas brillantes.']],
 17:[['Don Cítrico','¡Ay, Pokiesota! Escondí mis limoncitos de la suerte en la nevera de limonada y le puse TRES candados.'],['Don Cítrico','Y ahora no me acuerdo de las claves. Solo dejé acertijos de limones. Piensa con calma: lápiz, papel y un poquito de acidez.']],
 21:[['Pingüino Patinador','¡Qué antojo! La barra de mantequilla más rica del Polo quedó congelada en medio del lago.'],['Pingüino Patinador','El hielo es resbaloso y frágil: si paso tres veces por el mismo sitio, se rompe. Guíame con cuidado. Son tres lagos.']]});
window.DLG.dial.intro=['Una nevera de limonada con tres candados y acertijos de limones. Mi tipo de problema favorito: ácido.','Si te equivocas, los limones se ríen. Yo también.'];

/* ===== Día 2 · El carnaval de la máscara errante ===== */
(function(){const D=window.DLG,COM=D.adv19&&D.adv19.ev?{time60:D.adv19.ev.time60||[]}:{};
D.adv2={intro:['Carnaval, faroles y una máscara encantada suelta. Cuatro latidos que encontrar. Ningún mapa. Perfecto.','Hoy la aventura es en la plaza. Yo vigilo desde aquí… desde una distancia prudente.'],
 win:['Cuatro capítulos, cinco atrapadas y un carnaval entero a salvo. Eso ya es una leyenda.','¡Máscara calmada y carnaval salvado! Ese corazón ahora es tuyo. Ya no muerde. Casi nunca.','Cuatro latidos, tres atrapadas y ni un farol fuera de lugar… bueno, alguno. La leyenda no tiene por qué saberlo.'],
 ev:Object.assign({},COM,{
  latido:[d=>d.tag==='roof'?'¡Latido del toldo! Escalar cajas de feria no figura en ningún manual de héroes. Ahora sí.':null,
   d=>d.tag==='tower'?'¡Latido de la torre del reloj! Desde allá arriba se ve todo el carnaval… y lo lejos que quedó el suelo.':null,
   d=>d.tag==='kids'?'Los niños entregaron su latido. Perdieron a las escondidas contra una heroína. No es vergüenza, es tradición.':null,
   d=>d.tag==='lanterns'?'¡La fuente soltó un latido! Los faroles cantaron, el agua brilló. Este pueblo esconde sus secretos con mucho estilo.':null,
   d=>d.n===3?'Tres latidos. El cuarto te está esperando. Los latidos son pacientes; la máscara, no.':null,
   d=>d.n===4?'¡Los cuatro latidos! Escucha… algo allá arriba acaba de enojarse.':null],
  kid:[d=>d.n===1?'¡Primer niño atrapado! Detrás de la máscara había… un niño. Los misterios de este pueblo tienen límites.':null,
   d=>d.n===2?'Van dos. El tercero cree que no lo has visto. Déjalo creerlo un segundo más.':null,
   d=>d.n===3?'¡Los tres! Las escondidas terminaron. Ellos pierden, tú ganas un latido. Así funciona el reino.':null],
  kids_done:['Los niños dejaron su latido junto a la carpa de rayas. Ve antes de que cambien las reglas del juego.'],
  lantern_ok:[d=>d.n===1?'Primer farol encendido. El sol sale primero, como dice la canción. Bien leído.':null,
   d=>d.n===2?'Dos faroles. La canción va por buen camino. No improvises ahora.':null,
   d=>d.n===3?'Tres faroles. Uno más y la plaza entera se ilumina. Sin presión.':null],
  lanterns_done:['¡Los cuatro faroles! La fuente responde con un latido. Algunas puertas no se abren con espadas, sino con canciones.'],
  lantern_bad:[d=>`¿El farol ${d.c||'ese'}? Se apagaron todos. La canción era clara: sol, hoja, corazón, cielo. El orden importa en los acertijos antiguos.`,
   d=>`Farol ${d.c||'equivocado'}. Los cuatro se apagaron, como ofendidos. Pregúntale al Mascarero la canción completa.`],
  mask_aim:['¡Círculo rojo! Sal de ahí.','La máscara te tiene en la mira. Muévete.','Va a caer en picada. Un paso al costado basta… si lo das ahora.'],
  mask_stuck:['¡Se clavó en el suelo! Es tu oportunidad, ¡atrápala!','Está atorada y aturdida. Los jefes siempre dejan una apertura. Esa es.','¡Ahora! Antes de que recuerde que sabe volar.'],
  dive_hit:['Te cayó encima. Diez segundos menos. El círculo rojo no era decoración.','Esquivar consiste en no estar donde cae el golpe. Lo dejo como apunte.','Recibiste la picada de lleno. Valiente, sí. Táctico, no tanto.'],
  mask_escape:['Se soltó y volvió a volar. La apertura dura poco; la próxima vez, corre apenas se clave.','Escapó. Los jefes perdonan una vez. Dos, ya es costumbre.'],
  mask_hit:[d=>d.n===1?'¡Primera atrapada! La máscara chilla. Le dolió más el orgullo que las plumas.':null,d=>d.n===2?'¡Dos! Algo cambió en su mirada. Eso nunca es buena señal en un jefe.':null,d=>d.n===3?'¡Tres! Dos más. Ya no está tan segura de sí misma.':null,d=>d.n===4?'¡Cuatro! Le queda un último truco. Los jefes siempre guardan uno.':null],
  chapter:[d=>d.n===2?'El callejón de los espejos. Cada espejo te devuelve la mirada. Los centinelas, también.':null,d=>d.n===3?'El taller del Mascarero. Huele a pegamento, pintura y trampa.':null,d=>d.n===4?'La azotea del campanario. Sin cajas, sin escondites, sin excusas.':null],
  seen:['¡Te vieron! De vuelta a la última esquina segura. Los centinelas no tienen sentido del humor.','Visto. El cono amarillo era una pista bastante generosa, por cierto.','Te descubrieron. Espera a que te den la espalda; la paciencia también es un arma.','Otra vez a la entrada. El sigilo no consiste en correr frente a los guardias.'],
  ribbon:[d=>d.n===1?'Primera cinta dorada. Brilla demasiado para un callejón tan oscuro, pero bueno.':null,d=>d.n===2?'Dos cintas. Una más y la reja no tendrá argumentos.':null,d=>d.n===3?'¡Las tres cintas! Escucha: la reja del fondo se está abriendo.':null],
  gate_open:['La reja bajó. Al fondo está el taller. Cruza antes de que los centinelas cambien de turno.'],
  shuffle_start:[d=>d.n===1?'Primera ronda. El hechizo ya va rápido, y apenas está calentando.':null,d=>d.n===2?'Segunda ronda. La máscara aceleró el hechizo. Un sombrero, un solo sombrero.':null,d=>d.n===3?'Última ronda. El hechizo a toda velocidad. Ni el Mascarero sabría cuál es.':null],
  shell_pick:['Se detuvieron. ¿Cuál es? Acércate y levántalo.','Los sombreros quietos, la máscara escondida. Tu turno.'],
  shell_ok:[d=>d.n===1?'¡La encontraste! La máscara frunce el ceño. Más rondas, más rápido.':null,d=>d.n===2?'¡Otra vez! Ya no le está pareciendo divertido su propio juego.':null,d=>d.n===3?'¡Tres de tres! Un ojo de halcón. La máscara está furiosa.':null],
  shell_bad:['Sombrero vacío. Doce segundos menos y una máscara riéndose de ti desde algún lado.','Ese no era. Los sombreros se ven iguales, pero solo uno tiene la carcajada adentro.','Vacío. Vuelve a empezar la ronda; esta vez síguelo sin mirar los demás.'],
  phase2:['Cuidado: ahora, cuando se suelte del suelo, dejará mini máscaras persiguiéndote. Corre en círculos; se cansan rápido.'],
  phase3:['Último truco: al caer suelta ondas por el suelo. Salta cuando la onda llegue a tus pies.'],
  minis:['¡Mini máscaras! No te dejes tocar. Duran poco, tú duras más.','Volvieron las mini máscaras. Corre en círculo hasta que se desvanezcan.'],
  mini_hit:['Te alcanzó una mini máscara. Cinco segundos menos. Eran pequeñas, pero no lentas.','Mordisco de mini máscara. Corre en círculos; ellas giran peor que tú.'],
  wave:['¡Onda! Salta cuando llegue a ti.'],
  wave_hit:['La onda te alcanzó. Saltar la habría dejado pasar por debajo.','Te pasó por encima la onda. O tú por debajo. El resultado es el mismo: seis segundos menos.'],
  mask_calm:['¡La tercera! Se encoge, se calma… y queda convertida en pin. Los jefes de este reino tienen finales muy elegantes.'],
  time60:['Un minuto. El sol del carnaval está por esconderse.','Queda un minuto. La máscara también lo sabe.']})};
window.QUEST[13]=[['Mascarero','¡Pokiesota! Corre, entra al carnaval. Mi máscara del corazón errante se escapó del taller… y está de mal humor.']];
window.BRIBE.adv2={o:{time:600},d:'más tiempo en cada capítulo'};
window.PUNISH&&(window.PUNISH.adv2={time:410});
window.PRANKS&&(window.PRANKS.adv2=['Jejeje, apagué los faroles para ver si te sabías la canción. ¿Te la sabías?']);
})();

/* ===== Día 24 · comentarios de cada capítulo ===== */
(function(){const D=window.DLG;const E=D.epic=D.epic||{};E.intro=E.intro||[];E.win=['Salvaste la Navidad. Veinticuatro retos, una isla encendida y un mago que aprendió algo. Yo también, un poquito.'];
E.ev=Object.assign(E.ev||{},{
 e_clue:[d=>d.n===1?'Primera pista. Las grandes investigaciones empiezan mirando el suelo.':null,d=>d.n===2?'Dos pistas. El ladrón deja rastro como quien quiere que lo sigan.':null,d=>d.n===3?'Tres de tres. Caso resuelto: Don Escarcha. Ahora falta lo difícil, que es ir a buscarlo.':null],
 e_mayor:['La alcaldesa ya te dio la misión. Oficialmente eres la heroína de la isla. Extraoficialmente también.'],
 e_ally:[d=>d.k==='cat'?'El gato negro abre un ojo, te mira y decide que vale la pena. Los gatos no eligen a cualquiera.':d.k==='ham'?'El hámster se despierta con las mejillas llenas de semillas. Provisiones para tres capítulos.':'El dragoncito estornuda una chispa de bienvenida. Casi te quema la bufanda. Casi.'],
 e_allyno:['Lo dejaste dormir. Respetable: nadie quiere aventuras antes del desayuno.'],
 e_gate:['El portón del norte se abre. La plaza ya te contó todo lo que sabía.'],
 e_snowhit:[d=>d.n===1?'Bolazo de nieve. El círculo rojo del suelo no era decoración navideña.':'Otro bolazo. Muévete apenas aparezca el círculo rojo.','Te dieron. La nieve en la cara es tradición, pero no hace falta coleccionarla.'],
 e_berg:[d=>d.n>0?`¡Iceberg! El bote aguanta ${d.n} golpe${d.n===1?'':'s'} más. Mira lejos, no al remo.`:null],
 e_fish:['¡Pez dorado! El mar te empuja hacia adelante. Agradécele con educación.'],
 e_hat:[d=>d.n===1?'¡Atrapado! El barquero aplaude. El viento, no tanto.':null,d=>d.n>=2?`Van ${d.n}. El sombrero ya te tiene respeto.`:null],
 e_hatfly:['Se escapó otra vez. Sigue la sombra del suelo: ahí va a caer.'],
 e_gull:['¡Gaviota! Viene en picada. Las gaviotas no respetan ninguna aventura.'],
 e_gullhit:['La gaviota te dio un aletazo. Tres segundos menos y una pluma de recuerdo.'],
 e_mirror_ok:[d=>d.n===1?'¡La luz llegó al cristal! Una sala menos. Los espejos ya te temen.':'¡Segunda sala resuelta! La cueva se rinde ante la física.'],
 e_flag:['Bandera alcanzada. Si caes, vuelves aquí y no al principio.'],
 e_milk:[d=>d.n>0?'¡Plaf! A la leche. Fría, por cierto. Vuelves a la última orilla.':null],
 e_gear_take:[d=>d.id==='techo'?'Engranaje del techo. Subir por cajas: lo que hacen todas las heroínas serias.':d.id==='patio'?'¡Engranaje del patio! Ahora sal de ahí antes de que te conviertan en muñeco de nieve.':'¡El engranaje detrás del hielo! La placa dorada hizo su magia.'],
 e_gear_put:[d=>d.n===1?'Primer engranaje en su lugar. La torre tose, pero no anda.':d.n===2?'Dos de tres. Ya se oye un tic. Un tic tímido.':'¡Los tres! Ahora toca la campana.'],
 e_drop:['Te dieron y se te cayó el engranaje. Recógelo: no se fue lejos.'],
 e_plate:['La caja pisó la placa y el muro de hielo se está derritiendo. Ingeniería de pueblo.'],
 e_patrol:['El guardia del patio te empujó. Pasa cuando esté al otro lado de su ronda.'],
 e_bell:['¡Tan, tan, tan! Hasta los soldados se quedaron tiesos.'],
 e_jar:[d=>d.n===1?'Primer frasco de luz. Late como un corazoncito.':d.n===2?'Dos frascos. Uno más y la cima te abre la puerta.':'¡Los tres frascos! La puerta de la cima ya te reconoce.'],
 e_fall:[d=>d.n===1?'Al abismo. Por suerte la bandera te devolvió. Las banderas aquí son muy maternales.':d.n===3?'Tercera caída. El abismo ya te saluda por tu nombre.':'Otra caída. Mira dónde cae la sombra antes de saltar.'],
 e_icicle:['¡Carámbano en la cabeza! La sombra del suelo avisa dónde va a caer.','Te pegó un carámbano. Ojo con las sombras que crecen.'],
 e_wind:[d=>d.dir>0?'¡Viene una ráfaga hacia la derecha! Agárrate bien.':'¡Viene una ráfaga hacia la izquierda! Agárrate bien.'],
 e_gate2:['El portón de la cima se abre. Arriba hace más frío, y no es por la altura.'],
 e_throwhit:[d=>d.n===1?'¡Primer bolazo! El soldado no lo vio venir.':null,d=>d.n>=4?`Van ${d.n} bolazos. La plaza ya es tuya.`:null],
 e_throwmiss:['Pegaste en el muro. Espera a que asomen la cabeza.'],
 e_dance_show:[d=>d.n===1?'Mira las bengalas. Tres colores. Fácil… por ahora.':d.n>=4?'Secuencia larga. Repite los colores en voz baja mientras se encienden.':null],
 e_dance_go:['Tu turno. Pisa las plataformas en el mismo orden.'],
 e_dance_ok:[d=>d.n===1?'¡Bien! Los soldados mueven un pie. Uno solo, pero lo mueven.':d.n===3?'Ya están bailando de verdad. Mírales las caderas de nieve.':null],
 e_dance_bad:['Ese color no era. Los soldados se detienen, confundidos. Vuelve a mirar la secuencia.'],
 e_choco_take:['Jarra llena. Camina con cuidado: el chocolate caliente no perdona.'],
 e_choco_pour:['Vertiendo… toca Parar cuando llegue a la línea verde.'],
 e_choco_ok:[d=>d.n===1?'¡Justo en la línea! La primera luz sale volando.':d.n>=4?`Van ${d.n} frascos. El chocolate ya sale más rápido, ojo.`:null],
 e_choco_over:['Se rebosó. Pasaste la línea roja y el frasco se agrietó. Para un poco antes.'],
 e_choco_low:['Te quedaste corta. El frasco necesita llegar a la línea verde.'],
 e_zap:['¡Chispa roja! Esas se saltan, no se pisan.'],
 e_wirefall:['Te saliste del cable. Camina por la línea dorada del centro.'],
 e_reflect:[d=>d.n===1?'¡Devuelto! Así se juega al tenis con un mago.':d.n===3?'Tres devoluciones seguidas. Don Escarcha empieza a sudar. Bueno, a derretirse.':null],
 e_bossret:['¡Te lo devolvió! Prepárate: viene más rápido.'],
 e_bhit:[d=>d.phase===1?'¡Le diste con su propio hielo! Eso tiene que doler en el orgullo.':d.phase===2?'¡Golpe! Ya no se ríe tanto.':'¡Otro! Está a punto de caer.'],
 e_bhurt:[d=>d.n>0?`Te alcanzó el orbe. Te quedan ${d.n} corazones. Toca Acción cuando lo tengas encima.`:null],
 e_spikes:['¡Picos de hielo! Sal de los círculos azules.'],
 e_spikehit:['Te alcanzó un pico de hielo. Los círculos azules avisan un segundo antes.'],
 e_slam:['¡Va a golpear el suelo! Prepárate para saltar la onda.'],
 e_wavehit:['La onda te alcanzó. Salta justo cuando llegue a tus pies.'],
 e_shield:['¡El escudo de Copito te protegió! Ese muñeco vale oro. Bueno, nieve.'],
 e_potion:['El hámster dejó una poción en el suelo. Corazón extra a la vista.'],
 e_potion_take:['¡Poción! Un corazón más. El hámster siempre tiene algo en los cachetes.'],
 e_bossdown:['¡Don Escarcha cayó! Las luces se escapan de su bastón.'],
 e_peace:['Le ofreciste una luz. Esto no lo enseñan en ninguna escuela de héroes.'],
 e_duelend:['Ganaste el duelo. Las luces vuelven a casa.'],
 time60:['Queda un minuto. La medianoche se acerca, y no va a esperar.']});
})();

/* ===== Día 22 · acertijos de San Lucerito ===== */
(function(){const D=window.DLG;const S=D.story=D.story||{};S.ev=Object.assign(S.ev||{},{
 riddle_ok:[d=>d.id==='s1'?'El reloj. Doña Clementina sabía que lo sabías. Esas señoras siempre saben.':null,d=>d.id==='s2'?'Tres horas, tres veces cinco. La tía ya te respeta más que a sus ochenta y siete relojes.':null,
   d=>d.id==='s3'?'La sombra. Botón finge que no le impresionó, pero ya te está siguiendo.':null,d=>d.id==='s5'?'Leíste al revés como si fuera lo más normal. En San Lucerito lo es.':null,d=>d.id==='s7'?'Un hueco. El boticario se va a olvidar de esto en cinco minutos, pero tú no.':null],
 riddle_bad:[d=>d.id==='s2'?'Cuenta las horas desde el mediodía y multiplica. La tía no tiene prisa; los relojes, sí.':null,d=>d.id==='s3'?'Algo que te sigue todo el día y se va cuando apagan la luz. No es el gato.':null,
   d=>d.id==='s5'?'Lee la carta de la última letra a la primera. Como los espejos.':null,d=>d.id==='s7'?'Piensa en una pala y en la tierra. Mientras más sacas…':null,'Una lámpara menos. En este pueblo los errores se notan en la calle.']});
})();

/* ===== Día 23 · La víspera de las luces ===== */
(function(){const D=window.DLG;D.vispera={intro:['La víspera. Las luces maduran esta noche y alguien tiene que cuidarlas. Adivina a quién le tocó.'],
 win:['Llegaste a la medianoche con el estuche lleno. Lo que pasó después no fue culpa tuya. Mañana lo arreglamos.'],
 ev:{v_pick:['Una luz en la mano. Tibia, como un pan recién salido del horno.','Esa luz te queda bien. Llévala al estuche antes de encariñarte.'],
  v_store:[d=>d.n===1?'Primera luz en el estuche. El baúl suspira de gusto.':null,d=>d.n===6?'Seis luces guardadas. El estuche ya brilla por dentro como una lámpara de sala.':null,d=>d.n>=10?`Van ${d.n}. El estuche no recuerda haber estado tan lleno.`:null],
  v_sprite:['Un duende de escarcha entró a la plaza. Se nota por el frío en los tobillos.','Otro duende. Vienen por las luces del suelo primero.'],
  v_grab:['¡Un duende agarró una luz! Persíguelo antes de que llegue al borde de la plaza.','Ese duende tiene una luz. Va más lento cuando carga algo: alcánzalo.'],
  v_tag:[d=>d.n===1?'¡Lo tocaste y se deshizo en copos! Los duendes no soportan el calor de una mano.':null,d=>d.n>=5?`${d.n} duendes deshechos. Ya te tienen miedo.`:null],
  v_tag_save:['¡Soltó la luz! Recógela antes de que venga otro.'],
  v_bell:[d=>d.n>=3?`¡${d.n} duendes derretidos de un solo campanazo! La Alcaldesa va a querer ponerte en una estampilla.`:null,'¡Campanazo! Se derritieron como helado junto a una chimenea.','Dong. De ese duende solo quedó un charquito con cara de ofendido.'],
  v_bell_miss:['Campanazo al aire. Muy bonito, pero no había nadie. Espera a tenerlos cerca.'],
  v_lamp:['Farol plantado. Ningún duende entra a esa luz sin quemarse los pies.','El farol guardián despertó. Esa zona ya es tuya.'],
  v_full:['Maletín lleno. Ve al estuche antes de que parezcas un árbol de Navidad con patas.'],
  v_tired:['Sin aliento. Hasta las heroínas respiran; suelta Correr un momento y se recarga.'],
  v_stolen:[d=>`Se llevaron una luz. Van ${d.n}. Cada una que se va es una ventana menos encendida mañana.`],
  v_hour:[d=>d.h===1?'Son las diez. Las luces caen más seguido y los duendes se animan.':d.h===2?'Las once. Se levantó viento y los duendes vienen más rápido.':'Última hora. Llegan en parejas. Aguanta hasta la medianoche.']}};
window.QUEST[23]=[['Alcaldesa Pingüina','Esta noche maduran las luces del árbol, Pokiesota. El estuche de la víspera te espera en la plaza.']];
window.BRIBE.vispera={o:{easy:true},d:'duendes más lentos y menos luces que guardar'};
window.PUNISH&&(window.PUNISH.vispera={goal:46});
})();

/* ===== Día 13 · El vals del flan crujiente ===== */
(function(){const D=window.DLG;const R=D.rhythm=D.rhythm||{};R.intro=['Hoy eres la guitarrista de la banda de la cocina. El flan solo se pone crujiente con música.','Cada círculo es una nota. Si aciertas suena bonito; si fallas, suena como gato pisado.'];
R.ev=Object.assign(R.ev||{},{streak:[d=>d.n===10?'¡Diez notas seguidas! Multiplicador por dos. El flan ya mueve las caderas.':null,d=>d.n===20?'¡Veinte! Por tres. La cocina entera está bailando.':null,d=>d.n===30?'¡Treinta seguidas! Por cuatro. El chef está llorando sobre la masa.':null],
 miss:[d=>d.n===4?'Cuatro notas perdidas. Mira el carril de la que viene, no la que ya pasó.':null,d=>d.n===8?'Ocho. El flan-ómetro está bajando: acierta unas cuantas para recuperarlo.':null,'Se te escapan las notas rápidas. En esas, toca un poquito antes.'],
 rhythm_wrong:['Tocaste un carril sin nota. Eso no es música, es un susto.','Desafinado. Toca solo cuando la nota llega al círculo.']});})();
