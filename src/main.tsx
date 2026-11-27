import React, {useEffect, useState, useRef} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
import artwork from './neuron-art.json';
import {organisms, type Organism} from './organisms';
import {OrganismDetail, type Variable} from './Details';
import {Environment} from './Environment';

function NeuralNetwork({ready,active,onActivate,count,motion}:{ready:boolean;active:number|null;onActivate:(n:number)=>void;count:number;motion:boolean}){
 const cx=813.4,cy=521.81;
 return <svg className={'network supplied-network '+(ready?'ready':'')} viewBox="0 0 1660 940.2" role="group" aria-label="Red neuronal interactiva. Selecciona una conexión para enviar un impulso.">
 <defs>
  <radialGradient id="neural-fill" cx="49%" cy="55%" r="68%"><stop stopColor="#a7f1fa" stopOpacity=".85"/><stop offset=".22" stopColor="#80caec" stopOpacity=".8"/><stop offset=".48" stopColor="#9283dc" stopOpacity=".76"/><stop offset=".72" stopColor="#527fc3" stopOpacity=".72"/><stop offset="1" stopColor="#7267b0" stopOpacity=".62"/></radialGradient>
  <radialGradient id="soma-glow"><stop stopColor="#efffff"/><stop offset=".12" stopColor="#bbfaff"/><stop offset=".34" stopColor="#5ed7ef" stopOpacity=".75"/><stop offset=".72" stopColor="#2589b7" stopOpacity=".18"/><stop offset="1" stopColor="#0c6595" stopOpacity="0"/></radialGradient>
  <linearGradient id="soma-body" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b5faff" stopOpacity=".8"/><stop offset=".45" stopColor="#3aaacb" stopOpacity=".35"/><stop offset="1" stopColor="#164e77" stopOpacity=".6"/></linearGradient>
  <filter id="neural-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
  <radialGradient id="white-halo"><stop offset="0" stopColor="#ffffff" stopOpacity=".9"/><stop offset=".25" stopColor="#ffffff" stopOpacity=".55"/><stop offset="1" stopColor="#ffffff" stopOpacity="0"/></radialGradient>
  <filter id="node-glow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  {artwork.paths.map((d,i)=><mask id={`art-mask-${i}`} key={i}><path d={d} fill="white"/></mask>)}
  <clipPath id="reveal-art"><circle cx={cx} cy={cy} r={ready?1900:0} className="reveal-radius"/></clipPath>
 </defs>
 <g clipPath="url(#reveal-art)">
 <g className="art-halo" fill="#56d8ee" filter="url(#neural-blur)">{artwork.paths.map((d,i)=><path key={i} d={d}/>)}</g>
 <g fill="url(#neural-fill)" className="art-body">{artwork.paths.map((d,i)=><path key={i} d={d}/>)}</g>
 <g className="art-nodes">{artwork.dots.map((dot,i)=><g key={i}><circle cx={dot.cx} cy={dot.cy} r={Math.max(12,dot.r*2.5)} fill="url(#white-halo)"/><circle cx={dot.cx} cy={dot.cy} r={Math.max(2.3,dot.r*.55)} fill="#ffffff" opacity=".98" filter="url(#node-glow)"/></g>)}</g>
 {!motion && count===0 && <g className="branch-hints" pointerEvents="none" aria-hidden="true">{artwork.paths.slice(0,4).map((d,i)=><path key={i} d={d} className="branch-hint" style={{animationDelay:`${3+i*1.6}s`}}/>)}</g>}
 <g mask={`url(#art-mask-${active})`} pointerEvents="none">{active!==null&&motion&&<path d={artwork.paths[active]} fill="#c5fbff" opacity=".7"/>}{active!==null&&!motion&&<g key={count}><circle cx={cx} cy={cy} r="0" fill="none" stroke="#bafcff" strokeWidth="48" opacity=".8" filter="url(#neural-blur)"><animate attributeName="r" from="25" to="1250" dur="2s" fill="freeze"/><animate attributeName="opacity" values=".75;.5;0" dur="2s" fill="freeze"/></circle><circle cx={cx} cy={cy} r="0" fill="none" stroke="#e0ffff" strokeWidth="8" opacity=".9"><animate attributeName="r" from="25" to="1250" dur="2s" fill="freeze"/><animate attributeName="opacity" values=".9;.7;0" dur="2s" fill="freeze"/></circle></g>}</g>
 {artwork.paths.map((d,i)=><path key={i} d={d} className="art-hit" tabIndex={0} role="button" aria-label={`Activar conexión ${i+1}`} onClick={()=>onActivate(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onActivate(i)}}}/>)}
 </g>
 <g className="soma-pulse" pointerEvents="none"><circle cx={cx} cy={cy} r="165" fill="url(#soma-glow)" opacity=".95"/><circle cx={cx} cy={cy} r="53.65" fill="url(#soma-body)" stroke="#a3f3ff" strokeOpacity=".42" strokeWidth="2"/><circle cx={cx} cy={cy} r="55" fill="url(#soma-glow)"/><circle cx={cx} cy={cy} r="11" fill="#ffffff" filter="url(#node-glow)"/></g>
 </svg>
}
function App(){const [ready,setReady]=useState(false);const [active,setActive]=useState<number|null>(null);const [count,setCount]=useState(0);const [motion,setMotion]=useState(false);const [view,setView]=useState<'intro'|'explore'|'detail'|'environment'|'reflection'>('intro');const [selected,setSelected]=useState<Organism|null>(null);const [selecting,setSelecting]=useState<string|null>(null);const [variable,setVariable]=useState<Variable>('intensity');const [transitioning,setTransitioning]=useState(false);const [origin,setOrigin]=useState({x:'71%',y:'51%'});const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>{const m=window.matchMedia('(prefers-reduced-motion: reduce)');setMotion(m.matches);const t=setTimeout(()=>setReady(true),m.matches?0:5200);return()=>clearTimeout(t)},[]);
 function start(){if(transitioning)return;const rect=document.querySelector('.soma-pulse')?.getBoundingClientRect();if(rect)setOrigin({x:`${rect.left+rect.width/2}px`,y:`${rect.top+rect.height/2}px`});if(motion){setReady(true);setView('explore');return}setTransitioning(true);setTimeout(()=>{setReady(true);setView('explore')},650);setTimeout(()=>setTransitioning(false),1500)}
 function selectOrganism(o:Organism){if(selecting)return;setSelecting(o.id);setSelected(o);activate(o.branch);setTimeout(()=>{setView('detail');setSelecting(null)},motion?0:1100)}
 function activate(n:number){if(timer.current)clearTimeout(timer.current);setActive(n);setCount(c=>c+1);timer.current=setTimeout(()=>setActive(null),2600)}
 return <main className={`experience ${ready?'is-ready':''} ${view!=='intro'?'exploring':''} ${selecting?'selecting':''} ${view==='detail'||view==='environment'?'showing-detail':''} ${transitioning?'is-transitioning':''}`}>
 <div className="water"/><div className="grain"/><div className="particles" aria-hidden="true">{Array.from({length:45},(_,i)=><i key={i} style={{left:`${(i*47+13)%100}%`,top:`${(i*73+19)%100}%`,animationDelay:`-${i%13}s`,opacity:.15+(i%4)*.1}}/>)}</div>
 <section className="stage" aria-label="Introducción a la red neuronal"><NeuralNetwork ready={ready||motion} active={active} onActivate={activate} count={count} motion={motion}/>{view==='intro'&&<div className="hero"><h1>El océano<br/><em>responde.</em></h1><p className="hero-lead">En las profundidades, cada destello es una respuesta de vida.</p><p className="hero-description">Explora una red luminosa y descubre cómo los organismos marinos utilizan la bioluminiscencia para adaptarse, comunicarse y sobrevivir.</p><button className="start-button" onClick={start}>Empezar<img src="/assets/flecha.svg" alt="" aria-hidden="true"/></button></div>}
 {view==='explore'&&<div className="species-layer">{organisms.map((animal,i)=><button type="button" className={`species species-${i+1} ${selecting===animal.id?'selected':''}`} key={animal.file} style={{animationDelay:`${1.0+i*.13}s`}} onClick={()=>selectOrganism(animal)} aria-label={`Explorar ${animal.name}`} disabled={!!selecting}><img src={`/assets/especies/${animal.file}`} alt="" style={{animationDelay:`${2+i*.13}s`}}/></button>)}<div className="explore-instruction"><img src="/assets/click.svg" alt=""/><p>Toca un organismo<br/>para descubrir<br/>su historia.</p></div><button className="back-button" onClick={()=>setView('intro')}>Volver al inicio</button><button className="reflection-link" onClick={()=>setView('reflection')}>Reflexión</button></div>}
 {view==='reflection'&&<section className="reflection-screen" aria-labelledby="reflection-title"><div className="reflection-copy"><h1 id="reflection-title">Reflexión</h1><p className="reflection-lead">Nosotros reaccionamos con impulsos.<br/><span>En el océano, la vida responde con luz.</span></p><p>Ante el peligro, buscamos protegernos.<br/>Ante los cambios, buscamos adaptarnos.<br/>Ante lo desconocido, encontramos formas de sobrevivir.</p><p>En las profundidades, la bioluminiscencia es una de las maneras en que la vida responde a estos mismos desafíos.</p><p className="reflection-question">¿Qué tan diferentes somos de aquello que vive en la oscuridad?</p><button className="reflection-back" onClick={()=>setView('explore')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m0 0 7-7m-7 7 7 7"/></svg>Regresar a la red</button></div><div className="reflection-art"><img src="/assets/especies/medusa-peine.png" alt="Medusa peine en una célula luminosa"/></div></section>}
 {(view==='detail'||view==='environment')&&selected&&<div className="detail-layer">{view==='detail'?<OrganismDetail organism={selected} onBack={()=>{setView('explore');setSelected(null)}} onVariable={v=>{setVariable(v);setView('environment')}}/>:<Environment organism={selected} variable={variable} onChange={setVariable} onBack={()=>setView('detail')}/>}</div>}
 </section>
 {view==='intro'&&<div className="bottom"><div className="instruction"><span className="pulse-icon"><i/></span><div><strong>{count?'HAS DESPERTADO UNA RESPUESTA':'DESPIERTA LA RED'}</strong><p>{count?'Cada impulso es el comienzo de una conexión.':'Toca una conexión para despertar una respuesta.'}</p></div></div></div>}
 {!ready&&<button className="skip" onClick={()=>setReady(true)}>Omitir introducción <span>ESC</span></button>}
 {transitioning&&<div className="transition-orb" style={{left:origin.x,top:origin.y}} aria-hidden="true"/>}
 <div className="sr-only" aria-live="polite">{active!==null?`Impulso enviado por la conexión ${active+1}.`:''}</div>
 <KeyboardSkip onSkip={()=>setReady(true)}/></main>}
function KeyboardSkip({onSkip}:{onSkip:()=>void}){useEffect(()=>{const f=(e:KeyboardEvent)=>{if(e.key==='Escape')onSkip()};window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f)},[onSkip]);return null}
createRoot(document.getElementById('root')!).render(<App/>);
