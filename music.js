'use strict';
// Original instrumental patterns synthesized entirely on this device.
// No recordings, external audio services, or melodies from existing songs.
const musicThemes={
 lobby:{bpm:96,beats:4,wave:'triangle',chords:[[60,64,67,71],[57,60,64,67],[62,65,69,72],[55,59,62,65],[64,67,71,74],[57,60,64,67],[62,65,69,72],[55,59,62,65]],melody:[[76,null,79,81],[72,76,null,79],[74,77,81,null],[77,74,71,74],[79,null,83,81],[76,72,76,null],[77,81,79,74],[71,null,74,72]]},
 piano:{bpm:72,beats:3,wave:'sine',chords:[[60,64,67],[55,59,62],[57,60,64],[53,57,60],[62,65,69],[57,60,64],[53,57,60],[55,59,62]],melody:[[76,79,74],[71,74,79],[72,76,81],[77,76,72],[74,77,81],[76,72,69],[72,77,76],[74,71,72]]},
 ambient:{bpm:58,beats:4,wave:'sine',chords:[[60,67,72,76],[57,64,69,72],[53,60,65,69],[55,62,67,71],[60,67,72,74],[64,71,76,79],[53,60,65,72],[55,62,67,74]],melody:[[84,null,null,79],[81,null,76,null],[77,null,72,null],[74,null,79,null],[83,null,81,null],[79,null,76,null],[77,null,84,null],[79,null,74,null]]}
};
let musicBus=null,musicContext=null,musicNext=0,musicStep=0,musicTheme='',musicPlaying=false,musicUnlocking=false;
const musicHz=n=>440*Math.pow(2,(n-69)/12);
function musicButtonUI(){const b=$('musicToggle');b.textContent=!prefs.music?'Music off':ac?.state!=='running'?'Enable music':'Music on';b.setAttribute('aria-pressed',String(Boolean(prefs.music)));$('musicStatus').textContent=!prefs.music?'Background music is off.':ac?.state!=='running'?'Tap Music to enable audio on this device.':'Background music enabled. Pauses while an alarm rings or the app is hidden.'}
function musicGain(){return Math.max(0,Math.min(1,Number(prefs.musicVolume??22)/100))*.48}
function stopMusic(){if(musicBus&&musicContext?.state==='running'){const t=musicContext.currentTime;musicBus.gain.cancelScheduledValues(t);musicBus.gain.setTargetAtTime(0,t,.035)}musicPlaying=false;musicNext=0}
function musicNote(n,start,duration,level,type,soft=false){if(n===null||n===undefined||!musicBus)return;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=musicHz(n);g.gain.setValueAtTime(.0001,start);g.gain.linearRampToValueAtTime(level,start+(soft?.16:.025));g.gain.exponentialRampToValueAtTime(.0001,start+duration);o.connect(g).connect(musicBus);o.start(start);o.stop(start+duration+.03);o.onended=()=>{o.disconnect();g.disconnect()}}
function musicTick(){if(!prefs.music||document.hidden||$('ring')&&!$('ring').hidden||!ac||ac.state!=='running'){if(musicPlaying)stopMusic();return}
const selected=musicThemes[prefs.musicStyle]?prefs.musicStyle:'lobby',theme=musicThemes[selected],beat=60/theme.bpm;
if(musicContext!==ac||!musicBus){musicContext=ac;musicBus=ac.createGain();musicBus.gain.value=0;musicBus.connect(ac.destination)}
if(!musicPlaying||selected!==musicTheme){stopMusic();musicTheme=selected;musicPlaying=true;musicStep=0;musicNext=ac.currentTime+.07;musicBus.gain.setTargetAtTime(musicGain(),ac.currentTime+.03,.08)}
if(musicNext<ac.currentTime-.2)musicNext=ac.currentTime+.07;
while(musicNext<ac.currentTime+.18){const bar=Math.floor(musicStep/theme.beats)%theme.chords.length,sub=musicStep%theme.beats,chord=theme.chords[bar],note=theme.melody[bar][sub],at=Math.max(musicNext,ac.currentTime+.005),soft=selected==='ambient';
if(sub===0){musicNote(chord[0]-12,at,beat*1.4,.12,'sine',soft);if(soft)chord.slice(1).forEach((n,i)=>musicNote(n,at+i*.08,beat*3.6,.055,'sine',true))}
if(!soft){const n=chord[(sub+1)%chord.length];musicNote(n,at,beat*.83,.09,theme.wave);if(selected==='lobby'&&sub%2===1)musicNote(chord[(sub+2)%chord.length],at+.09,beat*.65,.045,'sine')}
musicNote(note,at+(selected==='lobby'&&sub%2===1?.035:0),beat*(soft?1.7:.94),.13,theme.wave,soft);
musicStep++;musicNext+=beat}
}
async function enableMusic(){if(musicUnlocking)return;musicUnlocking=true;try{await enableAudio();musicButtonUI();musicTick()}finally{musicUnlocking=false}}
$('musicToggle').onclick=async()=>{if(prefs.music&&ac?.state==='running'){prefs.music=false;stopMusic()}else{prefs.music=true;await enableMusic()}save();musicButtonUI()};
$('musicStyle').addEventListener('change',e=>{prefs.musicStyle=e.target.value;save();stopMusic();musicTick()});
$('musicVolume').addEventListener('input',e=>{prefs.musicVolume=Number(e.target.value);save();if(musicBus&&musicPlaying&&ac?.state==='running')musicBus.gain.setTargetAtTime(musicGain(),ac.currentTime,.05)});
$('settings').addEventListener('click',()=>{$('musicStyle').value=prefs.musicStyle||'lobby';$('musicVolume').value=prefs.musicVolume??22;musicButtonUI()});
document.addEventListener('click',e=>{if(prefs.music&&ac?.state!=='running'&&!e.target.closest('#musicToggle,#sound,#alarms,#ring'))enableMusic()},{capture:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMusic();else{musicButtonUI();musicTick()}});
new MutationObserver(()=>{if(!$('ring').hidden)stopMusic();else musicTick()}).observe($('ring'),{attributes:true,attributeFilter:['hidden']});
setInterval(musicTick,90);musicButtonUI();
