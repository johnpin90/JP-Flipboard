'use strict';
// Original reflections, not quotations or lyric translations. Song titles identify thematic inspirations only.
const musicCards=[
['memory','No dejes para mañana la vida que quieres vivir.','Don’t put off the life you want to live until tomorrow.','DtMF — Bad Bunny'],
['dance','Hay personas que se van, pero nos dejan una forma más bonita de vivir.','Some people leave us with a more beautiful way of living.','BAILE INoLVIDABLE — Bad Bunny'],
['coast','El descanso también es una manera de volver a empezar.','Rest is another way to begin again.','Un Verano Sin Ti — Bad Bunny (album)'],
['roots','El mundo es grande, pero tus raíces siempre merecen un lugar en él.','The world is vast, but your roots always deserve a place in it.','NUEVAYoL — Bad Bunny'],
['sunset','No todo lo que termina tiene que convertirse en una tristeza.','Not everything that ends has to become a sorrow.','Otro Atardecer — Bad Bunny & The Marías'],
['coast','A veces, la mejor compañía es alguien con quien puedes estar en silencio.','Sometimes the best company is someone you can be silent with.','Ojitos Lindos — Bad Bunny & Bomba Estéreo'],
['neon','Que una noche difícil no decida cómo vas a vivir el resto de tu vida.','Don’t let one difficult night decide how you live the rest of your life.','EL CLúB — Bad Bunny'],
['roots','Que llegar lejos nunca te haga olvidar de dónde saliste.','Never let how far you go make you forget where you started.','DeBÍ TiRAR MáS FOToS — Bad Bunny (album)'],
['dance','No necesitas un día perfecto para encontrar un motivo para celebrar.','You don’t need a perfect day to find a reason to celebrate.','Después de la Playa — Bad Bunny'],
['sunset','Hay recuerdos que merecen gratitud, aunque ya no tengan futuro.','Some memories deserve gratitude even when they have no future.','Un Verano Sin Ti — Bad Bunny (album)'],
['neon','No confundas extrañar a alguien con tener que volver.','Missing someone does not mean you have to go back.','SAYONARA — Álvaro Díaz (album)'],
['green','Sanar no tiene que verse bien para los demás; solo tiene que sentirse real para ti.','Healing doesn’t have to look good to others; it only has to feel real to you.','Feid — themes of heartbreak and growth'],
['dance','La alegría no necesita permiso de nadie.','Joy doesn’t need anyone’s permission.','Limbo — Daddy Yankee'],
['green','No tienes que esconder lo que sientes para demostrar que eres fuerte.','You don’t have to hide your feelings to prove you are strong.','Feid — themes of vulnerability'],
['neon','Haz espacio para la alegría, incluso cuando todavía estés resolviendo tu vida.','Make room for joy even while you are still figuring out your life.','Reggaetón — celebration and resilience'],
['roots','Lo que construyes vale más cuando recuerdas a quienes caminaron contigo.','What you build means more when you remember who walked beside you.','DeBÍ TiRAR MáS FOToS — Bad Bunny (album)']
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
let quoteMode='',quoteIndex=0,quoteNextAt=0,quoteSignature='',quoteRevealed=false;
const isQuote=()=>prefs.mode==='motivation'||prefs.mode==='reggaeton';
function getQuoteCards(){const base=prefs.mode==='reggaeton'?musicCards:motivationCards;const custom=(prefs.customQuotes||'').split('\n').map(x=>x.trim()).filter(Boolean).slice(0,30).map(x=>{const [es,en]=x.split('|').map(v=>v.trim());return ['roots',es,en||es,'']});return prefs.mode==='motivation'?base.concat(custom):base}
function nextQuote(step=1){const cards=getQuoteCards();quoteIndex=(quoteIndex+step+cards.length)%cards.length;quoteNextAt=Date.now()+Number(prefs.quoteInterval||60)*1000;quoteRevealed=false;quoteSignature='';updateQuote()}
function updateQuote(){if(!isQuote()){quoteMode='';return}const cards=getQuoteCards(),now=Date.now();if(quoteMode!==prefs.mode){quoteMode=prefs.mode;quoteIndex=Math.floor(now/86400000)%cards.length;quoteNextAt=now+Number(prefs.quoteInterval||60)*1000;quoteSignature='';quoteRevealed=false}if(now>=quoteNextAt){quoteIndex=(quoteIndex+1)%cards.length;quoteNextAt=now+Number(prefs.quoteInterval||60)*1000;quoteRevealed=false}quoteIndex%=cards.length;const card=cards[quoteIndex],en=prefs.quoteLang==='en',sig=[prefs.mode,quoteIndex,prefs.quoteLang,card[1]].join('|');if(sig!==quoteSignature){quoteSignature=sig;const stage=$('quoteStage');stage.dataset.mood=card[0];stage.dataset.kind=prefs.mode;const q=$('quoteText');q.textContent=card[en?2:1];q.lang=en?'en':'es';q.classList.remove('quoteEnter');void q.offsetWidth;q.classList.add('quoteEnter');$('quoteHeading').textContent=prefs.mode==='reggaeton'?'REGGAETÓN / '+(en?'A LITTLE RHYTHM':'UN POCO DE RITMO'):(en?'TODAY’S REMINDER':'RECORDATORIO DEL DÍA');$('quoteLanguage').textContent=en?'EN':'ES';$('quoteHint').textContent=en?'Reveal inspiration':'Ver inspiración';$('quoteHint').hidden=prefs.mode!=='reggaeton'||!card[3];$('quoteAnswer').hidden=true;$('quoteAnswer').textContent='';$('quoteCount').textContent=String(quoteIndex+1).padStart(2,'0')+' / '+cards.length}
const d=new Date();$('quoteTime').textContent=d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:!prefs.hour24});$('quoteDate').textContent=d.toLocaleDateString(en?'en-US':'es-ES',{weekday:'long',month:'long',day:'numeric'});
}
$('quotePrevious').onclick=()=>nextQuote(-1);$('quoteNext').onclick=()=>nextQuote(1);$('quoteLanguage').onclick=()=>{prefs.quoteLang=prefs.quoteLang==='en'?'es':'en';save();quoteRevealed=false;updateQuote()};$('quoteHint').onclick=()=>{const card=getQuoteCards()[quoteIndex];quoteRevealed=!quoteRevealed;$('quoteAnswer').textContent=card[3]||'';$('quoteAnswer').hidden=!quoteRevealed};$('quoteInterval').addEventListener('change',()=>{quoteNextAt=Date.now()+Number(prefs.quoteInterval||60)*1000});
document.querySelectorAll('nav [data-mode]').forEach(b=>b.addEventListener('click',()=>setTimeout(updateQuote,100)));
setInterval(()=>{if(!document.hidden)updateQuote()},250);updateQuote();
