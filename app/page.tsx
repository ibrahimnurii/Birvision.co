"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Activity, Eye, Users, ShieldCheck, TrendingUp, Camera, ScanFace, Clock3, MapPin, Menu, X, Check, Sparkles, CircleDot, ChevronDown, Play, BarChart3, BrainCircuit, Building2, Store, Zap } from "lucide-react";

const services = [
  { n:"01", icon:Users, title:"Customer Flow Analytics", tag:"KNOW YOUR TRAFFIC", desc:"Understand how people move through your stores, when they visit and where their attention goes.", points:["Visitor counting & traffic trends","Peak-hour and occupancy insights","Entrance and exit analytics"], color:"violet" },
  { n:"02", icon:ScanFace, title:"Audience Intelligence", tag:"UNDERSTAND YOUR AUDIENCE", desc:"Build a clearer picture of your audience with aggregated visual insights that support smarter decisions.", points:["Demographic estimation","Audience pattern analysis","Time-based comparisons"], color:"orange" },
  { n:"03", icon:ShieldCheck, title:"Smart Loss Prevention", tag:"PROTECT WHAT MATTERS", desc:"Identify unusual activity and suspicious patterns early, using the cameras you already have.", points:["Suspicious activity detection","Unusual movement alerts","Incident review & event history"], color:"green" },
  { n:"04", icon:Activity, title:"Staff & Service Insights", tag:"MAKE SERVICE VISIBLE", desc:"See how service areas perform and understand operational interactions across the customer journey.", points:["Service-zone activity","Table and counter approach frequency","Operational activity patterns"], color:"violet" },
  { n:"05", icon:BarChart3, title:"Business Intelligence Dashboard", tag:"TURN DATA INTO ACTION", desc:"Bring locations, camera activity and performance indicators into one clear operational view.", points:["Live and historical dashboards","Branch-level comparisons","Exportable performance reports"], color:"orange" },
  { n:"06", icon:Camera, title:"Camera & Site Monitoring", tag:"ONE VIEW. EVERY LOCATION.", desc:"Connect existing IP camera infrastructure to a central monitoring and analytics layer.", points:["Multi-camera monitoring","Centralized branch overview","Camera status and event timeline"], color:"green" },
];

const sectors = [
  { icon:Store, title:"Retail & Supermarkets", desc:"Footfall, customer journeys, shelf-area activity and loss prevention." },
  { icon:Building2, title:"Shopping Centres", desc:"Visitor movement, zone performance and occupancy intelligence." },
  { icon:Zap, title:"Restaurants & Cafés", desc:"Guest flow, service interactions and table-area activity." },
  { icon:ShieldCheck, title:"Fuel Retail & Industrial", desc:"Operational safety monitoring and incident detection." },
];

const process = [
  {num:"01", title:"Connect", desc:"We connect to your existing IP camera infrastructure. No need to rebuild your entire system."},
  {num:"02", title:"Understand", desc:"Our vision systems interpret activity and turn video streams into structured operational signals."},
  {num:"03", title:"Improve", desc:"Your team uses clear dashboards, alerts and reports to make informed decisions."},
];

function Reveal({children, delay=0, className=""}:{children:React.ReactNode;delay?:number;className?:string}) {
  const ref=useRef(null); const visible=useInView(ref,{once:true,margin:"-70px"});
  return <motion.div ref={ref} className={className} initial={{opacity:0,y:34}} animate={visible?{opacity:1,y:0}:{opacity:0,y:34}} transition={{duration:.75,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}

function Wordmark({light=false}:{light?:boolean}) {
  return <a href="#top" className={`wordmark ${light?"wordmark-light":""}`} aria-label="BirVision home"><span className="brand-symbol"><i/><i/><i/><i/></span><span>bir<span>vision</span></span></a>;
}

function DashboardVisual() {
  return <div className="dashboard-shell">
    <div className="dash-top"><div className="dash-brand"><span className="mini-mark">b.</span><span>BirVision <small>INSIGHTS</small></span></div><div className="live-pill"><i/> LIVE SYSTEM</div></div>
    <div className="dash-heading"><div><span className="dash-kicker">OVERVIEW / ALL LOCATIONS</span><h3>Good morning, team.</h3><p>Here&apos;s what&apos;s happening across your stores today.</p></div><div className="dash-date">MON, 07 DEC <ChevronDown size={13}/></div></div>
    <div className="dash-stats">
      <div className="dash-stat"><span>VISITORS TODAY</span><strong>12,486</strong><em className="up">↗ 12.8%</em><div className="sparkline"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div></div>
      <div className="dash-stat"><span>AVG. DWELL TIME</span><strong>08:42 <small>min</small></strong><em className="up">↗ 4.2%</em><div className="sparkline second"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div></div>
      <div className="dash-stat"><span>ACTIVE CAMERAS</span><strong>48 <small>/ 52</small></strong><em className="neutral">92.3% uptime</em><div className="camera-dots"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
    </div>
    <div className="dash-bottom">
      <div className="chart-panel"><div className="panel-head"><span>VISITOR ACTIVITY</span><small>Today <ChevronDown size={11}/></small></div><div className="chart"><div className="chart-y"><span>1.5k</span><span>1.0k</span><span>0.5k</span><span>0</span></div><svg viewBox="0 0 440 130" preserveAspectRatio="none" aria-label="Visitor activity chart"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#9856E2" stopOpacity=".3"/><stop offset="100%" stopColor="#9856E2" stopOpacity="0"/></linearGradient></defs><path d="M0 103 C25 100 26 85 48 88 S77 103 96 74 S129 83 145 62 S178 72 195 48 S224 54 241 60 S268 25 290 38 S320 51 337 24 S368 34 385 16 S414 23 440 4 L440 130 L0 130 Z" fill="url(#area)"/><path d="M0 103 C25 100 26 85 48 88 S77 103 96 74 S129 83 145 62 S178 72 195 48 S224 54 241 60 S268 25 290 38 S320 51 337 24 S368 34 385 16 S414 23 440 4" fill="none" stroke="#9856E2" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/></svg></div><div className="chart-x"><span>08 AM</span><span>10 AM</span><span>12 PM</span><span>02 PM</span><span>04 PM</span><span>06 PM</span></div></div>
      <div className="activity-panel"><div className="panel-head"><span>RECENT ACTIVITY</span><span className="all-link">VIEW ALL <ArrowUpRight size={11}/></span></div><div className="activity-row"><i className="activity-icon violet-bg"><Users size={13}/></i><div><b>Visitor peak detected</b><small>Branch 04 · Main entrance</small></div><time>2m ago</time></div><div className="activity-row"><i className="activity-icon orange-bg"><ShieldCheck size={13}/></i><div><b>Event flagged for review</b><small>Branch 02 · Zone B</small></div><time>8m ago</time></div><div className="activity-row"><i className="activity-icon green-bg"><Camera size={13}/></i><div><b>Camera reconnected</b><small>Branch 01 · Cam 08</small></div><time>14m ago</time></div></div>
    </div>
    <div className="dash-foot"><span><i/> ALL SYSTEMS OPERATIONAL</span><span>POWERED BY BIRVISION AI</span></div>
    <div className="float-chip chip-one"><span className="chip-icon"><Eye size={14}/></span><span><b>Live intelligence</b><small>Every camera. More context.</small></span></div>
    <div className="float-chip chip-two"><span className="chip-icon orange-chip"><TrendingUp size={14}/></span><span><b>+18.6%</b><small>Store engagement</small></span></div>
  </div>;
}

export default function Home() {
  const [menuOpen,setMenuOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  const heroRef=useRef(null);
  const {scrollYProgress}=useScroll({target:heroRef,offset:["start start","end start"]});
  const heroY=useTransform(scrollYProgress,[0,1],[0,130]);
  const heroOpacity=useTransform(scrollYProgress,[0,.85],[1,0]);
  useEffect(()=>{const fn=()=>setScrolled(window.scrollY>20);window.addEventListener("scroll",fn,{passive:true});return()=>window.removeEventListener("scroll",fn)},[]);
  const close=()=>setMenuOpen(false);
  return <main id="top">
    <header className={scrolled?"header header-scrolled":"header"}>
      <div className="nav-wrap"><Wordmark/><nav className={menuOpen?"nav nav-open":"nav"}><a href="#platform" onClick={close}>Platform</a><a href="#solutions" onClick={close}>Solutions</a><a href="#industries" onClick={close}>Industries</a><a href="#about" onClick={close}>About us</a><a href="#contact" className="nav-mobile-cta" onClick={close}>Let&apos;s talk <ArrowUpRight size={15}/></a></nav><a href="#contact" className="nav-cta">Let&apos;s talk <ArrowUpRight size={15}/></a><button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button></div>
    </header>

    <section className="hero" ref={heroRef}>
      <div className="hero-grid"/>
      <div className="hero-glow glow-a"/><div className="hero-glow glow-b"/>
      <motion.div className="hero-inner" style={{y:heroY,opacity:heroOpacity}}>
        <motion.div className="eyebrow" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.15}}><span className="eyebrow-dot"/> INTELLIGENCE, IN EVERY FRAME <span className="eyebrow-line"/></motion.div>
        <motion.h1 initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.25,ease:[.22,1,.36,1]}}>See more.<br/><span>Understand</span> better.<br/>Act smarter.</motion.h1>
        <motion.div className="hero-bottom" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.5,duration:.7}}><p>We turn your existing cameras into a powerful source of business intelligence — helping you understand people, protect spaces and make every decision count.</p><a href="#solutions" className="circle-link"><span>EXPLORE THE PLATFORM</span><i><ArrowDownRight size={19}/></i></a></motion.div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.96,y:30}} animate={{opacity:1,scale:1,y:0}} transition={{duration:1,delay:.7,ease:[.22,1,.36,1]}}><DashboardVisual/></motion.div>
      </motion.div>
      <div className="hero-index"><span>01</span><i/> A NEW PERSPECTIVE ON RETAIL</div>
      <div className="hero-side-note">BUILT TO SEE WHAT OTHERS MISS</div>
    </section>

    <section className="intro section-pad" id="platform">
      <div className="section-label"><span>01 / THE PLATFORM</span><i/></div>
      <div className="intro-grid"><Reveal><div className="intro-statement">Your cameras are already watching.<br/><span>Let&apos;s make them understand.</span></div></Reveal><Reveal delay={.12}><div className="intro-copy"><p className="lead">A smarter way to run physical spaces.</p><p>BirVision transforms ordinary camera infrastructure into actionable intelligence. We connect visual data with the questions that matter to your business — from customer behaviour and operational performance to safety and security.</p><a href="#about" className="text-link">GET TO KNOW BIRVISION <ArrowUpRight size={15}/></a></div></Reveal></div>
      <div className="intro-ribbon"><span>ONE PLATFORM</span><i/><span>MULTIPLE PERSPECTIVES</span><i/><span>BETTER DECISIONS</span><i/><span>BUILT AROUND YOUR BUSINESS</span></div>
    </section>

    <section className="solutions section-pad" id="solutions">
      <div className="section-label"><span>02 / WHAT WE DO</span><i/></div>
      <div className="section-heading"><Reveal><div><p className="overline">THE BIRVISION ECOSYSTEM</p><h2>From raw footage<br/>to <span>real insight.</span></h2></div></Reveal><Reveal delay={.12}><p className="heading-aside">One connected platform. Six ways to see your business differently.</p></Reveal></div>
      <div className="service-grid">{services.map((s,i)=>{const Icon=s.icon;return <Reveal key={s.n} delay={(i%2)*.08}><article className={`service-card ${s.color}`}><div className="service-top"><span>{s.n} / SOLUTION</span><Icon size={22} strokeWidth={1.5}/></div><div className="service-content"><span className="service-tag">{s.tag}</span><h3>{s.title}</h3><p>{s.desc}</p></div><ul>{s.points.map(p=><li key={p}><Check size={13}/>{p}</li>)}</ul><div className="service-bottom"><span>EXPLORE SOLUTION</span><ArrowUpRight size={17}/></div></article></Reveal>})}</div>
    </section>

    <section className="manifesto">
      <div className="manifesto-orbit orbit-one"/><div className="manifesto-orbit orbit-two"/><div className="manifesto-orbit orbit-three"/>
      <Reveal><div className="manifesto-content"><span className="manifesto-kicker"><Sparkles size={14}/> A DIFFERENT WAY OF SEEING</span><h2>Don&apos;t just<br/>watch your business.<br/><em>Understand it.</em></h2><p>The most valuable signals are often hidden in plain sight. BirVision helps bring them into focus.</p><a href="#contact" className="manifesto-link">LET&apos;S FIND YOUR BLIND SPOTS <ArrowUpRight size={17}/></a></div></Reveal>
      <div className="manifesto-mark">B.</div>
    </section>

    <section className="industries section-pad" id="industries">
      <div className="section-label"><span>03 / WHERE WE WORK</span><i/></div>
      <div className="section-heading"><Reveal><div><p className="overline">BUILT FOR THE REAL WORLD</p><h2>Different spaces.<br/><span>Shared clarity.</span></h2></div></Reveal><Reveal delay={.12}><p className="heading-aside">Flexible intelligence designed around the realities of your environment and the goals of your team.</p></Reveal></div>
      <div className="industry-grid">{sectors.map((s,i)=>{const Icon=s.icon;return <Reveal key={s.title} delay={i*.08}><article className="industry-card"><div className="industry-icon"><Icon size={22} strokeWidth={1.5}/></div><div className="industry-no">0{i+1}</div><h3>{s.title}</h3><p>{s.desc}</p><a href="#contact" aria-label={`Discuss ${s.title}`}><ArrowUpRight size={18}/></a></article></Reveal>})}</div>
    </section>

    <section className="how section-pad" id="about">
      <div className="section-label"><span>04 / HOW IT WORKS</span><i/></div>
      <div className="how-layout"><Reveal><div className="how-title"><p className="overline">SIMPLE BY DESIGN</p><h2>Make your<br/>infrastructure<br/><span>work smarter.</span></h2><p>Start with the cameras you have. Build towards the intelligence you need.</p><a href="#contact" className="dark-button">DISCUSS YOUR PROJECT <ArrowUpRight size={16}/></a></div></Reveal><div className="steps">{process.map((p,i)=><Reveal key={p.num} delay={i*.12}><div className="step"><span className="step-num">{p.num}</span><div><h3>{p.title}</h3><p>{p.desc}</p></div><div className="step-arrow"><ArrowUpRight size={18}/></div></div></Reveal>)}</div></div>
    </section>

    <section className="proof section-pad">
      <div className="proof-left"><Reveal><p className="overline">RECOGNITION & MOMENTUM</p><h2>Built with purpose.<br/><span>Recognised for impact.</span></h2><p className="proof-copy">BirVision is an emerging technology platform shaped by real operational challenges and a belief that better visibility leads to better outcomes.</p></Reveal></div>
      <div className="proof-right"><Reveal delay={.1}><div className="recognition"><span className="recognition-index">01</span><div><b>ABB Innovation</b><small>1ST PLACE · INNOVATION RECOGNITION</small></div><ArrowUpRight size={17}/></div><div className="recognition"><span className="recognition-index">02</span><div><b>Veysəloğlu SID</b><small>2ND PLACE · INNOVATION CHALLENGE</small></div><ArrowUpRight size={17}/></div><div className="recognition"><span className="recognition-index">03</span><div><b>SOCAR WIN</b><small>OPEN INNOVATION · DEEP-DIVE STAGE</small></div><ArrowUpRight size={17}/></div></Reveal></div>
    </section>

    <section className="contact" id="contact">
      <div className="contact-glow"/>
      <div className="section-label"><span>05 / START A CONVERSATION</span><i/></div>
      <Reveal><div className="contact-main"><p className="overline">YOUR NEXT DECISION STARTS HERE</p><h2>Let&apos;s see<br/><span>what&apos;s possible.</span></h2><p>Tell us about your space, your challenges and what you want to understand better. We&apos;ll take it from there.</p><a className="contact-button" href="mailto:hello@birvision.co?subject=Let%27s%20talk%20BirVision">LET&apos;S TALK <ArrowUpRight size={18}/></a></div></Reveal>
      <div className="contact-bottom"><Wordmark light/><a href="mailto:hello@birvision.co">HELLO@BIRVISION.CO <ArrowUpRight size={13}/></a><span>BAKU, AZERBAIJAN · WORKING EVERYWHERE</span></div>
    </section>

    <footer className="footer"><span>© 2026 BIRVISION. ALL RIGHTS RESERVED.</span><span>INTELLIGENCE, IN EVERY FRAME.</span><a href="#top">BACK TO TOP ↑</a></footer>
    <AnimatePresence>{menuOpen&&<motion.button className="menu-backdrop" initial={{opacity:0}} animate={{opacity:.25}} exit={{opacity:0}} onClick={close} aria-label="Close navigation"/>}</AnimatePresence>
  </main>;
}
