'use strict';
// A time-driven, local kinetic clock: no geographic or astronomy claims.
const ns='http://www.w3.org/2000/svg',ticks=$('orbitTicks');
for(let i=0;i<60;i++){const a=i*Math.PI/30,major=i%5===0,inner=major?110:116,outer=120;const line=document.createElementNS(ns,'line');line.setAttribute('x1',150+Math.sin(a)*inner);line.setAttribute('y1',150-Math.cos(a)*inner);line.setAttribute('x2',150+Math.sin(a)*outer);line.setAttribute('y2',150-Math.cos(a)*outer);line.setAttribute('class',major?'majorTick':'minorTick');ticks.append(line)}
const stars=$('orbitStars');for(let i=0;i<74;i++){const star=document.createElement('i');star.className='orbitStar';const a=(i*137.508)%100,b=(i*73.31+19)%100;star.style.left=a+'%';star.style.top=b+'%';const size=i%11===0?2.5:1+(i%3)*.4;star.style.width=size+'px';star.style.height=size+'px';star.style.setProperty('--tw',(5+i%8)+'s');star.style.setProperty('--td',-(i%13)+'s');star.style.opacity=String(.25+(i%7)*.1);stars.append(star)}
if(typeof prefs.orbitMotion!=='boolean')prefs.orbitMotion=true;
function setOrbitMotion(){const on=prefs.orbitMotion;$('orbitStage').dataset.motion=String(on);$('orbitMotion').textContent=on?'Motion on':'Motion off';$('orbitMotion').setAttribute('aria-pressed',String(on))}
$('orbitMotion').onclick=()=>{prefs.orbitMotion=!prefs.orbitMotion;setOrbitMotion();save()};setOrbitMotion();
let orbitLast='';
function updateOrbit(){if(prefs.mode!=='orbit'||document.hidden)return;const d=new Date(),h=d.getHours(),m=d.getMinutes(),s=d.getSeconds();const key=h+':'+m+':'+s+':'+prefs.hour24+':'+(prefs.weather?.temp??'');if(key===orbitLast)return;orbitLast=key;
const phase=h<6?'night':h<9?'dawn':h<17?'day':h<20?'dusk':'night';$('orbitStage').dataset.phase=phase;
$('orbitHourHand').setAttribute('transform','rotate('+((h%12)*30+m*.5+s/120)+' 150 150)');$('orbitMinuteHand').setAttribute('transform','rotate('+(m*6+s*.1)+' 150 150)');$('orbitSecondHand').setAttribute('transform','rotate('+(s*6)+' 150 150)');
const day=(h*3600+m*60+s)/86400,angle=day*Math.PI*2-Math.PI/2;$('orbitDayDot').setAttribute('cx',150+138*Math.cos(angle));$('orbitDayDot').setAttribute('cy',150+138*Math.sin(angle));$('orbitProgress').setAttribute('stroke-dasharray',(day*867.08)+' 867.08');
$('orbitTime').textContent=d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:!prefs.hour24});$('orbitDate').textContent=d.toLocaleDateString([], {weekday:'long',month:'long',day:'numeric'});$('orbitPhase').textContent=({dawn:'MORNING LIGHT',day:'DAYLIGHT',dusk:'GOLDEN HOUR',night:'AFTER DARK'})[phase];$('orbitDayPct').textContent=Math.floor(day*100)+'% OF TODAY';const w=prefs.weather;$('orbitWeather').textContent=w?w.temp+'°F · '+w.label:'LOCAL TIME';}
setInterval(updateOrbit,200);document.addEventListener('visibilitychange',()=>{orbitLast='';updateOrbit()});updateOrbit();
