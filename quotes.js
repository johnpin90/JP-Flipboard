'use strict';
// Original reflections, not quotations or lyric translations. Song titles identify thematic inspirations only.
const musicCards=[
  [
    "memory",
    "No dejes para mañana la vida que quieres vivir.",
    "Don’t put off the life you want to live until tomorrow.",
    "DtMF — Bad Bunny"
  ],
  [
    "dance",
    "Hay personas que se van, pero nos dejan una forma más bonita de vivir.",
    "Some people leave us with a more beautiful way of living.",
    "BAILE INoLVIDABLE — Bad Bunny"
  ],
  [
    "roots",
    "El mundo es grande, pero tus raíces siempre merecen un lugar en él.",
    "The world is vast, but your roots always deserve a place in it.",
    "NUEVAYoL — Bad Bunny"
  ],
  [
    "sunset",
    "No todo lo que termina tiene que convertirse en una tristeza.",
    "Not everything that ends has to become a sorrow.",
    "Otro Atardecer (con The Marías) — Bad Bunny"
  ],
  [
    "coast",
    "A veces, la mejor compañía es alguien con quien puedes estar en silencio.",
    "Sometimes the best company is someone you can be silent with.",
    "Ojitos Lindos (con Bomba Estéreo) — Bad Bunny"
  ],
  [
    "neon",
    "Que una noche difícil no decida cómo vas a vivir el resto de tu vida.",
    "Don’t let one difficult night decide how you live the rest of your life.",
    "EL CLúB — Bad Bunny"
  ],
  [
    "dance",
    "No necesitas un día perfecto para encontrar un motivo para celebrar.",
    "You don’t need a perfect day to find a reason to celebrate.",
    "Después de la Playa — Bad Bunny"
  ],
  [
    "dance",
    "La creatividad empieza cuando dejas de pedir permiso para ser diferente.",
    "Creativity begins when you stop asking permission to be different.",
    "Safaera (con Jowell & Randy y Ñengo Flow) — Bad Bunny"
  ],
  [
    "roots",
    "La libertad también consiste en decidir qué compromisos quieres asumir.",
    "Freedom also means choosing which commitments you want to make.",
    "Tití Me Preguntó — Bad Bunny"
  ],
  [
    "sunset",
    "La distancia no obliga a tu corazón a quedarse en el pasado.",
    "Distance does not require your heart to remain in the past.",
    "Yonaguni — Bad Bunny"
  ],
  [
    "neon",
    "Hay conexiones que se disfrutan más cuando nadie necesita presumirlas.",
    "Some connections are better enjoyed when nobody needs to show them off.",
    "DÁKITI (con Jhayco) — Bad Bunny"
  ],
  [
    "coast",
    "No confundas una personalidad tranquila con una vida sin aventuras.",
    "Don’t mistake a quiet personality for a life without adventures.",
    "Callaíta (con Tainy) — Bad Bunny"
  ],
  [
    "dance",
    "La confianza se siente mejor cuando nace de aceptarte.",
    "Confidence feels better when it comes from accepting yourself.",
    "Me Porto Bonito (con Chencho Corleone) — Bad Bunny"
  ],
  [
    "coast",
    "Una tarde sin planes puede convertirse en tu mejor recuerdo.",
    "An unplanned afternoon can become your favorite memory.",
    "Moscow Mule — Bad Bunny"
  ],
  [
    "sunset",
    "No necesitas conquistar a quien prefiere caminar por su cuenta.",
    "You don’t need to win over someone who prefers their own path.",
    "Neverita — Bad Bunny"
  ],
  [
    "neon",
    "Disfruta la intensidad sin renunciar a tu equilibrio.",
    "Enjoy intensity without giving up your balance.",
    "Efecto — Bad Bunny"
  ],
  [
    "dance",
    "Tu alegría y tus límites pueden ocupar el mismo espacio.",
    "Your joy and your boundaries can occupy the same space.",
    "Yo Perreo Sola — Bad Bunny"
  ],
  [
    "memory",
    "Sanar es aprender a pasar por lugares conocidos sin perderte en ellos.",
    "Healing is learning to pass familiar places without getting lost in them.",
    "Si Veo a Tu Mamá — Bad Bunny"
  ],
  [
    "green",
    "Cerrar una puerta también puede ser un acto de cuidado propio.",
    "Closing a door can also be an act of self-care.",
    "Vete — Bad Bunny"
  ],
  [
    "memory",
    "Una decepción no tiene por qué definir tu capacidad de amar.",
    "One disappointment need not define your ability to love.",
    "Amorfoda — Bad Bunny"
  ],
  [
    "memory",
    "Un recuerdo puede visitarte sin convertirse otra vez en tu hogar.",
    "A memory can visit without becoming your home again.",
    "La Canción (con J Balvin) — Bad Bunny"
  ],
  [
    "dance",
    "Date permiso de disfrutar sin convertir cada momento en una obligación.",
    "Give yourself permission to enjoy life without turning every moment into a duty.",
    "PERRO NEGRO (con Feid) — Bad Bunny"
  ],
  [
    "neon",
    "El afecto vale más cuando nace de una elección mutua.",
    "Affection means more when it grows from a mutual choice.",
    "MÍA (con Drake) — Bad Bunny"
  ],
  [
    "sunset",
    "A veces hace falta aceptar tu parte para dejar de repetir la historia.",
    "Sometimes you must accept your part to stop repeating the story.",
    "Ignorantes (con Sech) — Bad Bunny"
  ],
  [
    "neon",
    "Ningún lujo reemplaza la tranquilidad de sentirte en casa.",
    "No luxury replaces the peace of feeling at home.",
    "Otra Noche en Miami — Bad Bunny"
  ],
  [
    "dance",
    "Cuando encuentres tu impulso, úsalo para llegar más lejos.",
    "When you find your momentum, use it to go further.",
    "Gasolina — Daddy Yankee"
  ],
  [
    "memory",
    "El ayer merece una lección, no el control de tu mañana.",
    "Yesterday deserves a lesson, not control over tomorrow.",
    "Lo Que Pasó, Pasó — Daddy Yankee"
  ],
  [
    "neon",
    "Atrévete a salir del molde que otros eligieron para ti.",
    "Dare to step outside the mold others chose for you.",
    "Rompe — Daddy Yankee"
  ],
  [
    "dance",
    "La alegría no necesita permiso de nadie.",
    "Joy doesn’t need anyone’s permission.",
    "Limbo — Daddy Yankee"
  ],
  [
    "dance",
    "Reconoce lo extraordinario sin necesitar poseerlo.",
    "Appreciate what is extraordinary without needing to possess it.",
    "Dura — Daddy Yankee"
  ],
  [
    "coast",
    "No hace falta correr para disfrutar del ritmo de la vida.",
    "You don’t have to rush to enjoy life’s rhythm.",
    "Con Calma (con Snow) — Daddy Yankee"
  ],
  [
    "dance",
    "A veces moverte es suficiente para cambiar de ánimo.",
    "Sometimes movement is enough to change your mood.",
    "Shaky Shaky — Daddy Yankee"
  ],
  [
    "green",
    "Una pequeña decisión valiente puede cambiar la dirección de tu día.",
    "One small brave decision can redirect your day.",
    "Que Tire Pa Lante — Daddy Yankee"
  ],
  [
    "neon",
    "Deja que tus acciones hablen antes que tu reputación.",
    "Let your actions speak before your reputation does.",
    "Impacto — Daddy Yankee"
  ],
  [
    "sunset",
    "No esperes a perder una relación para aprender a escuchar.",
    "Don’t wait until you lose a relationship to learn to listen.",
    "Llamado de Emergencia — Daddy Yankee"
  ],
  [
    "neon",
    "La honestidad evita que los sentimientos se conviertan en laberintos.",
    "Honesty keeps feelings from becoming labyrinths.",
    "Dile — Don Omar"
  ],
  [
    "dance",
    "La energía que compartes puede transformar una habitación.",
    "The energy you share can transform a room.",
    "Dale Don Dale — Don Omar"
  ],
  [
    "dance",
    "Las diferencias se hacen pequeñas cuando encontramos algo que celebrar juntos.",
    "Differences grow smaller when we find something to celebrate together.",
    "Danza Kuduro (con Lucenzo) — Don Omar"
  ],
  [
    "memory",
    "No sacrifiques tu dignidad por alguien que no sabe cuidarte.",
    "Don’t sacrifice your dignity for someone who cannot care for you.",
    "Pobre Diabla — Don Omar"
  ],
  [
    "coast",
    "Cada amanecer ofrece una oportunidad que ayer no existía.",
    "Every sunrise offers an opportunity that did not exist yesterday.",
    "Salió el Sol — Don Omar"
  ],
  [
    "sunset",
    "Abrir el corazón no exige olvidar lo que aprendiste al cerrarlo.",
    "Opening your heart does not require forgetting what closing it taught you.",
    "Dutty Love (con Natti Natasha) — Don Omar"
  ],
  [
    "memory",
    "El respeto se demuestra también cuando nadie está mirando.",
    "Respect is demonstrated even when no one is watching.",
    "Ella y Yo (con Aventura) — Don Omar"
  ],
  [
    "dance",
    "La felicidad puede comenzar con un instante de espontaneidad.",
    "Happiness can begin with a moment of spontaneity.",
    "Taboo — Don Omar"
  ],
  [
    "dance",
    "Hay días en que la mejor medicina es recuperar el movimiento.",
    "Some days the best remedy is finding movement again.",
    "Rakata — Wisin & Yandel"
  ],
  [
    "dance",
    "Celebra la energía que te permite estar presente.",
    "Celebrate the energy that allows you to be present.",
    "Pam Pam — Wisin & Yandel"
  ],
  [
    "neon",
    "Habitar tu propio cuerpo con confianza es una forma de libertad.",
    "Feeling confident in your own body is a form of freedom.",
    "Sexy Movimiento — Wisin & Yandel"
  ],
  [
    "dance",
    "La admiración es más sana cuando conserva el respeto.",
    "Admiration is healthier when it preserves respect.",
    "Abusadora — Wisin & Yandel"
  ],
  [
    "sunset",
    "Los detalles inesperados pueden acercar a dos mundos distintos.",
    "Unexpected details can bring two different worlds closer.",
    "Algo Me Gusta de Ti (con Chris Brown y T-Pain) — Wisin & Yandel"
  ],
  [
    "neon",
    "La química no sustituye la confianza; ambas merecen espacio.",
    "Chemistry does not replace trust; both deserve space.",
    "Noche de Sexo (con Romeo Santos) — Wisin & Yandel"
  ],
  [
    "green",
    "Si la oportunidad está frente a ti, deja de esperar una señal perfecta.",
    "When opportunity is in front of you, stop waiting for a perfect sign.",
    "Ahora Es — Wisin & Yandel"
  ],
  [
    "neon",
    "No toda atracción merece convertirse en una decisión.",
    "Not every attraction deserves to become a decision.",
    "Me Estás Tentando — Wisin & Yandel"
  ],
  [
    "dance",
    "La música puede reunir a quienes nunca aprendieron el mismo idioma.",
    "Music can unite people who never learned the same language.",
    "Mi Gente (con Willy William) — J Balvin"
  ],
  [
    "neon",
    "Permítete disfrutar sin explicar cada decisión a los demás.",
    "Allow yourself to enjoy life without explaining every decision to others.",
    "Ginza — J Balvin"
  ],
  [
    "sunset",
    "Las diferencias no impiden amar, pero aprender a escucharse importa.",
    "Differences don’t prevent love, but learning to listen matters.",
    "Ay Vamos — J Balvin"
  ],
  [
    "coast",
    "Descubrir algo nuevo empieza por abandonar lo conocido un momento.",
    "Discovery begins by leaving the familiar for a moment.",
    "Safari (con Pharrell Williams, BIA y Sky) — J Balvin"
  ],
  [
    "memory",
    "No des por garantizada la presencia de quien hoy camina contigo.",
    "Never take for granted the presence of someone walking beside you today.",
    "Rojo — J Balvin"
  ],
  [
    "coast",
    "Deja que la curiosidad le devuelva color a tu rutina.",
    "Let curiosity bring color back to your routine.",
    "Azul — J Balvin"
  ],
  [
    "dance",
    "Una comunidad se fortalece cuando comparte sus motivos de alegría.",
    "A community grows stronger when it shares its reasons for joy.",
    "In Da Getto (con Skrillex) — J Balvin"
  ],
  [
    "sunset",
    "Reencontrarte con alguien no significa que debas regresar a lo de antes.",
    "Meeting someone again does not mean returning to what once was.",
    "Qué Más Pues? (con María Becerra) — J Balvin"
  ],
  [
    "neon",
    "La noche puede traer recuerdos; el amanecer te pertenece a ti.",
    "The night may bring memories; the morning belongs to you.",
    "LUNA (con ATL Jacob) — Feid"
  ],
  [
    "green",
    "Recuperar la calma no significa negar lo que sentiste.",
    "Finding calm again does not mean denying what you felt.",
    "Normal — Feid"
  ],
  [
    "dance",
    "Celebra quién eres hoy, aunque todavía estés descubriendo quién serás.",
    "Celebrate who you are today, even while discovering who you will become.",
    "Feliz Cumpleaños Ferxxo — Feid"
  ],
  [
    "green",
    "El estilo más auténtico es el que no necesita aprobación.",
    "The most authentic style needs no approval.",
    "CLASSY 101 (con Young Miko) — Feid"
  ],
  [
    "neon",
    "A veces la mejor salida es dejar de dar vueltas al mismo recuerdo.",
    "Sometimes the best way out is to stop circling the same memory.",
    "CHORRITO PA LAS ANIMAS — Feid"
  ],
  [
    "sunset",
    "Extrañar a alguien no es motivo suficiente para ignorar tus necesidades.",
    "Missing someone is not enough reason to ignore your own needs.",
    "Hey Mor (con Ozuna) — Feid"
  ],
  [
    "memory",
    "Una historia importante puede quedarse contigo sin detener tus nuevos comienzos.",
    "An important story can stay with you without stopping new beginnings.",
    "Ferxxo 100 — Feid"
  ],
  [
    "memory",
    "La tristeza tiene su tiempo, pero no tiene derecho a toda tu vida.",
    "Sadness has its time, but it has no claim on your entire life.",
    "Tusa (con Nicki Minaj) — Karol G"
  ],
  [
    "green",
    "Tu valor no disminuye cuando alguien deja de reconocerlo.",
    "Your worth does not shrink when someone stops recognizing it.",
    "Bichota — Karol G"
  ],
  [
    "coast",
    "Vuelve a disfrutar de los lugares donde aprendiste a sentirte libre.",
    "Enjoy again the places where you learned to feel free.",
    "Provenza — Karol G"
  ],
  [
    "neon",
    "Elegirte a ti puede ser el final más saludable de una historia.",
    "Choosing yourself can be the healthiest ending to a story.",
    "MAMIII (con Becky G) — Karol G"
  ],
  [
    "dance",
    "Recuperar tu independencia puede devolverle ligereza a tus días.",
    "Reclaiming your independence can bring lightness back to your days.",
    "Mi Cama — Karol G"
  ],
  [
    "coast",
    "No necesitas estar completamente bien para empezar a vivir mejor.",
    "You don’t need to be completely healed to start living better.",
    "Mientras Me Curo del Cora — Karol G"
  ],
  [
    "green",
    "Una desilusión no cancela tus ganas de arreglarte y salir al mundo.",
    "Disappointment does not cancel your desire to get ready and face the world.",
    "Se Preparó — Ozuna"
  ],
  [
    "sunset",
    "Decir lo que sientes con claridad también es un acto de valentía.",
    "Expressing your feelings clearly is also an act of courage.",
    "Dile Que Tú Me Quieres — Ozuna"
  ],
  [
    "coast",
    "Aprecia las pequeñas cosas que hacen más dulce un día común.",
    "Appreciate the little things that sweeten an ordinary day.",
    "Caramelo — Ozuna"
  ],
  [
    "dance",
    "No hace falta resolverlo todo antes de bailar un rato.",
    "You don’t have to solve everything before dancing for a while.",
    "Baila Baila Baila — Ozuna"
  ],
  [
    "dance",
    "Que la incertidumbre no te quite todos los momentos de disfrute.",
    "Don’t let uncertainty steal every moment of enjoyment.",
    "Síguelo Bailando — Ozuna"
  ],
  [
    "neon",
    "Una conexión auténtica deja espacio para ser tú mismo.",
    "A genuine connection leaves room to be yourself.",
    "La Modelo (con Cardi B) — Ozuna"
  ],
  [
    "memory",
    "Pedir perdón es empezar; cambiar es lo que le da sentido.",
    "An apology is a beginning; change is what gives it meaning.",
    "El Perdón (con Enrique Iglesias) — Nicky Jam"
  ],
  [
    "neon",
    "Disfruta los encuentros sin prometer un futuro que todavía no conoces.",
    "Enjoy encounters without promising a future you do not yet know.",
    "Hasta el Amanecer — Nicky Jam"
  ],
  [
    "dance",
    "Conserva la espontaneidad, pero no olvides la responsabilidad.",
    "Keep your spontaneity, but do not forget responsibility.",
    "Travesuras — Nicky Jam"
  ],
  [
    "dance",
    "La sencillez también puede dejar una huella inolvidable.",
    "Simplicity can leave an unforgettable mark too.",
    "X (con J Balvin) — Nicky Jam"
  ],
  [
    "sunset",
    "Mereces una historia en la que no tengas que competir por cariño.",
    "You deserve a story where you do not have to compete for affection.",
    "El Amante — Nicky Jam"
  ],
  [
    "memory",
    "Soltar a alguien incluye dejar de buscar noticias de su vida.",
    "Letting someone go includes no longer searching for news of their life.",
    "Si Tú la Ves (con Wisin) — Nicky Jam"
  ],
  [
    "coast",
    "Qué bonito es encontrar alegría en los detalles de otra persona.",
    "How beautiful it is to find joy in another person’s little details.",
    "Todo de Ti — Rauw Alejandro"
  ],
  [
    "neon",
    "La intensidad de un deseo no determina la calidad de una decisión.",
    "The intensity of a desire does not determine the quality of a decision.",
    "Desesperados (con Chencho Corleone) — Rauw Alejandro"
  ],
  [
    "sunset",
    "Las experiencias dejan marcas, pero tú decides qué significado darles.",
    "Experiences leave marks, but you choose what meaning to give them.",
    "Tattoo (remix con Camilo) — Rauw Alejandro"
  ],
  [
    "dance",
    "Romper la rutina de vez en cuando puede recordarte que estás viviendo.",
    "Breaking your routine occasionally can remind you that you are living.",
    "LOKERA (con Lyanno y Brray) — Rauw Alejandro"
  ],
  [
    "roots",
    "Innovar no exige abandonar aquello que te inspiró al principio.",
    "Innovation does not require abandoning what inspired you in the beginning.",
    "PUNTO 40 (con Baby Rasta) — Rauw Alejandro"
  ],
  [
    "neon",
    "La cercanía más valiosa no necesita espectáculo para sentirse especial.",
    "The most meaningful closeness needs no spectacle to feel special.",
    "2/Catorce — Rauw Alejandro"
  ],
  [
    "dance",
    "Puedes disfrutar plenamente y mantener tus límites intactos.",
    "You can enjoy yourself fully and keep your boundaries intact.",
    "Quiero Bailar — Ivy Queen"
  ],
  [
    "roots",
    "La cultura cobra fuerza cuando celebramos las historias que la construyeron.",
    "Culture grows stronger when we celebrate the stories that built it.",
    "Pa' Que Retozen — Tego Calderón"
  ],
  [
    "green",
    "Tu autenticidad vale más que encajar en las expectativas ajenas.",
    "Your authenticity is worth more than fitting into other people’s expectations.",
    "Atrévete-Te-Te — Calle 13"
  ],
  [
    "coast",
    "Un encuentro alegre puede convertirse en un puente entre dos vidas.",
    "A joyful encounter can become a bridge between two lives.",
    "Ven Báilalo — Ángel & Khriz"
  ],
  [
    "dance",
    "Celebra el presente sin hipotecar la tranquilidad del mañana.",
    "Celebrate the present without mortgaging tomorrow’s peace.",
    "Pepas — Farruko"
  ],
  [
    "memory",
    "Una distracción puede aliviar un momento, pero sanar requiere paciencia.",
    "A distraction can ease a moment, but healing requires patience.",
    "Otro Trago — Sech y Darell"
  ],
  [
    "green",
    "Dejar atrás lo que te lastima también libera espacio para lo que viene.",
    "Leaving what hurts behind also frees space for what comes next.",
    "Te Boté (Remix) — Nio García, Casper Mágico, Darell, Nicky Jam, Ozuna y Bad Bunny"
  ],
  [
    "sunset",
    "Una imagen de felicidad nunca cuenta toda la historia.",
    "An image of happiness never tells the whole story.",
    "Hawái — Maluma"
  ],
  [
    "coast",
    "Algunas experiencias se disfrutan más cuando les das tiempo.",
    "Some experiences are better enjoyed when you give them time.",
    "Despacito — Luis Fonsi y Daddy Yankee"
  ],
  [
    "neon",
    "La seguridad en ti mismo no necesita depender de las miradas ajenas.",
    "Self-confidence does not need to depend on other people’s attention.",
    "Envolver — Anitta"
  ]
];
const motivationCards=[
['roots','Volver a intentarlo también cuenta como avanzar.','Trying again counts as moving forward.'],
['memory','No dejes para mañana la vida que quieres vivir.','Don’t put off the life you want to live until tomorrow.'],
['sunset','No necesitas tenerlo todo resuelto para dar el siguiente paso.','You don’t need everything figured out to take the next step.'],
['coast','La paz también es una meta.','Peace is a goal, too.'],
['green','La disciplina es cuidar hoy lo que deseas tener mañana.','Discipline means caring today for what you want tomorrow.'],
['neon','Un día difícil no borra todo lo que has construido.','One difficult day does not erase everything you have built.'],
['roots','Que tus decisiones nazcan de tus valores, no de tus miedos.','Let your decisions come from your values, not your fears.'],
['dance','No esperes una ocasión especial para disfrutar de lo sencillo.','Don’t wait for a special occasion to enjoy the simple things.'],
['memory','Agradece el camino sin dejar de caminar.','Be grateful for the journey without stopping along the way.'],
['sunset','A veces avanzar significa dejar algo atrás.','Sometimes moving forward means leaving something behind.'],
['coast','Tu ritmo no tiene que parecerse al de nadie.','Your pace does not need to look like anyone else’s.'],
['green','Haz lo que puedas con lo que tienes, y empieza ahí.','Do what you can with what you have, and start there.']
];
let quoteMode='',quoteIndex=0,quoteNextAt=0,quoteSignature='',quoteRevealed=false,quoteOrder=[],quotePosition=0,quoteLibraryKey='';
const isQuote=()=>prefs.mode==='motivation'||prefs.mode==='reggaeton';
function getQuoteCards(){const custom=(prefs.customQuotes||'').split('\n').map(x=>x.trim()).filter(Boolean).slice(0,30).map(x=>{const [es,en]=x.split('|').map(v=>v.trim());return ['roots',es,en||es,'']});const base=motivationCards.concat(custom);return prefs.quoteMix?[...new Map(base.concat(musicCards).map(card=>[card[1],card])).values()]:prefs.mode==='reggaeton'?musicCards:base}
function shuffleQuotes(count,avoid=-1,avoidText=''){const order=Array.from({length:count},(_,i)=>i);for(let i=count-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}const cards=getQuoteCards();if(count>1&&(order[0]===avoid||cards[order[0]][1]===avoidText)){const j=order.findIndex(i=>i!==avoid&&cards[i][1]!==avoidText);if(j>0)[order[0],order[j]]=[order[j],order[0]]}return order}
function quoteKey(){return prefs.mode+'|'+Boolean(prefs.quoteMix)+'|'+(prefs.mode==='motivation'||prefs.quoteMix?prefs.customQuotes||'':'')}
function rememberQuote(card){try{localStorage.setItem('jp-flipboard-last-quote-'+prefs.mode,card[1])}catch{}}
function restartQuotes(cards){let last='';try{last=localStorage.getItem('jp-flipboard-last-quote-'+prefs.mode)||''}catch{}quoteOrder=shuffleQuotes(cards.length,-1,last);quotePosition=0;quoteIndex=quoteOrder[0];quoteNextAt=Date.now()+Number(prefs.quoteInterval||60)*1000;quoteRevealed=false;quoteSignature='';quoteLibraryKey=quoteKey()}
function moveQuote(step,cards){if(step<0){quotePosition=(quotePosition+quoteOrder.length-1)%quoteOrder.length}else if(quotePosition+1>=quoteOrder.length){quoteOrder=shuffleQuotes(cards.length,quoteIndex,cards[quoteIndex]?.[1]);quotePosition=0}else{quotePosition++}quoteIndex=quoteOrder[quotePosition];quoteNextAt=Date.now()+Number(prefs.quoteInterval||60)*1000;quoteRevealed=false;quoteSignature=''}
function nextQuote(step=1){const cards=getQuoteCards();if(quoteLibraryKey!==quoteKey()||quoteOrder.length!==cards.length)restartQuotes(cards);else moveQuote(step,cards);updateQuote()}
function updateQuote(){if(!isQuote()){quoteMode='';return}const cards=getQuoteCards(),now=Date.now();if(quoteMode!==prefs.mode||quoteLibraryKey!==quoteKey()||quoteOrder.length!==cards.length){quoteMode=prefs.mode;restartQuotes(cards)}if(now>=quoteNextAt)moveQuote(1,cards);const card=cards[quoteIndex],en=prefs.quoteLang==='en',sig=[prefs.mode,quoteIndex,prefs.quoteLang,card[1]].join('|');if(sig!==quoteSignature){quoteSignature=sig;rememberQuote(card);const stage=$('quoteStage');stage.dataset.mood=card[0];stage.dataset.kind=card[3]?'reggaeton':'motivation';const q=$('quoteText');q.textContent=card[en?2:1];q.lang=en?'en':'es';q.classList.remove('quoteEnter');void q.offsetWidth;q.classList.add('quoteEnter');$('quoteHeading').textContent=card[3]?'REGGAETÓN / '+(en?'A LITTLE RHYTHM':'UN POCO DE RITMO'):(en?'TODAY’S REMINDER':'RECORDATORIO DEL DÍA');$('quoteLanguage').textContent=en?'EN':'ES';$('quoteHint').textContent=en?'Reveal inspiration':'Ver inspiración';$('quoteHint').hidden=!card[3];$('quoteAnswer').hidden=true;$('quoteAnswer').textContent='';$('quoteCount').textContent=String(quoteIndex+1).padStart(2,'0')+' / '+cards.length}
const d=new Date();$('quoteTime').textContent=d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:!prefs.hour24});$('quoteDate').textContent=d.toLocaleDateString(en?'en-US':'es-ES',{weekday:'long',month:'long',day:'numeric'});
}
$('quotePrevious').onclick=()=>nextQuote(-1);$('quoteNext').onclick=()=>nextQuote(1);$('quoteLanguage').onclick=()=>{prefs.quoteLang=prefs.quoteLang==='en'?'es':'en';save();quoteRevealed=false;updateQuote()};$('quoteHint').onclick=()=>{const card=getQuoteCards()[quoteIndex];quoteRevealed=!quoteRevealed;$('quoteAnswer').textContent=card[3]||'';$('quoteAnswer').hidden=!quoteRevealed};$('quoteInterval').addEventListener('change',()=>{quoteNextAt=Date.now()+Number(prefs.quoteInterval||60)*1000});
document.querySelectorAll('nav [data-mode]').forEach(b=>b.addEventListener('click',()=>setTimeout(updateQuote,100)));
setInterval(()=>{if(!document.hidden)updateQuote()},250);updateQuote();
