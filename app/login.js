'use client';
import {useState} from 'react';
import {supabase} from '../lib/auth';
const particles=Array.from({length:40},(_,i)=>({left:(i*29.3)%100+'%',delay:-(i%13)*.71+'s',duration:1.45+(i%7)*.21+'s',height:35+(i%5)*12+'px',opacity:.16+(i%4)*.12}));
export function Login({onEnter}){
 const [mode,setMode]=useState('signin'),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[show,setShow]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[leaving,setLeaving]=useState(false);
 const enter=()=>{setLeaving(true);setTimeout(onEnter,620)};
 async function submit(e){e.preventDefault();setMessage('');if(!supabase){setMessage('Account sign-in is not configured yet. Explore the public dashboard instead.');return;}setBusy(true);
 try{const res=mode==='signin'?await supabase.auth.signInWithPassword({email,password}):await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin}});
 if(res.error)throw res.error;
 if(res.data.session)enter();else setMessage('Check your email to verify your account before signing in.');
 }catch(err){setMessage(err.message||'Unable to sign in. Try again.');}finally{setBusy(false);}}
 return <main className={'landing '+(leaving?'leaving':'')}>
  <div className="atmosphere" aria-hidden="true">
   <div className="stars"/><div className="aurora"/><div className="cloud cloud-one"/><div className="cloud cloud-two"/><div className="cloud cloud-three"/>
   <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
   <div className="planet"><div className="planet-grid"/><div className="planet-land land1"/><div className="planet-land land2"/><div className="planet-land land3"/><span className="glow-dot d1"/><span className="glow-dot d2"/><span className="glow-dot d3"/></div>
   <div className="rain">{particles.map((p,i)=><i key={i} style={{left:p.left,animationDelay:p.delay,animationDuration:p.duration,height:p.height,opacity:p.opacity}}/>)}</div>
   <div className="haze"/><div className="wind wind-one"/><div className="wind wind-two"/>
  </div>
  <header className="login-nav"><div className="brand"><span className="brand-mark">◈</span><span>SignalWeave<span className="brand-earth"> EARTH</span></span></div><span className="network"><i/> ENVIRONMENTAL INTELLIGENCE</span></header>
  <div className="login-content">
   <section className="hero">
    <div className="eyebrow"><span/> THE PLANET IS SPEAKING.</div>
    <h1>See the signals.<br/><em>Shape tomorrow.</em></h1>
    <p>Make sense of the planet's changing conditions. Connect weather, water and air-quality signals before risks become crises.</p>
    <div className="hero-tags"><span>◎ Weather</span><span>◉ Air quality</span><span>◇ Water stress</span></div>
    <div className="hero-caption"><span className="signal-dot"/> From scattered information to actionable intelligence.</div>
   </section>
   <section className="login-card" aria-label="Account access">
    <div className="card-top"><span className="mini-icon">✳</span><span className="small-label">YOUR ENVIRONMENTAL COMMAND CENTER</span></div>
    <h2>{mode==='signin'?'Welcome back.':'Join the network.'}</h2>
    <p className="muted">{mode==='signin'?'Sign in to your personal intelligence workspace.':'Create your account and start tracking your city.'}</p>
    {!supabase&&<div className="setup-note">Account setup is pending. You can explore the public dashboard without signing in.</div>}
    <form onSubmit={submit}>
     <label htmlFor="email">Email address</label><input id="email" autoComplete="email" type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} required disabled={!supabase}/>
     <label htmlFor="password">Password</label><div className="password-wrap"><input id="password" autoComplete={mode==='signin'?'current-password':'new-password'} type={show?'text':'password'} placeholder="Enter your password" value={password} onChange={e=>setPassword(e.target.value)} minLength={mode==='signup'?8:1} required disabled={!supabase}/><button type="button" className="show-pass" onClick={()=>setShow(!show)} aria-label={show?'Hide password':'Show password'} disabled={!supabase}>{show?'Hide':'Show'}</button></div>
     {message&&<p className="form-message" role="status">{message}</p>}
     <button className="primary" type="submit" disabled={!supabase||busy}>{busy?'Connecting…':mode==='signin'?'Sign in to SignalWeave':'Create account'} <span>↗</span></button>
    </form>
    <div className="switch-mode">{mode==='signin'?'New here?':'Already registered?'} <button onClick={()=>{setMode(mode==='signin'?'signup':'signin');setMessage('');}}>{mode==='signin'?'Create an account':'Sign in'}</button></div>
    <div className="divider"><span/> OR <span/></div>
    <button className="secondary" onClick={enter}>Explore public dashboard <span>→</span></button>
   </section>
  </div>
  <footer className="login-footer"><span>© {new Date().getFullYear()} SignalWeave Earth</span><span>Evidence first · Uncertainty matters</span></footer>
  <div className="transition-wind" aria-hidden="true"><i/><i/><i/><i/></div>
 </main>;
}
