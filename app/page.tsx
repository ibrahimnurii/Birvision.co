"use client";

import "lenis/dist/lenis.css";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Activity,
  Building2, Camera, ChartNoAxesCombined, Check, ChevronRight, Eye,
  Fuel, Menu, ScanEye, ShieldCheck, Store, Utensils, Users, X, Zap
} from "lucide-react";

const dashboards = [
  {
    id: "01",
    eyebrow: "RESTAURANT INTELLIGENCE",
    title: "Restoran monitorinqi",
    description: "Müştəri axını, masa istifadəsi, xidmət keyfiyyəti və əməliyyatları vahid paneldə izləyin.",
    image: "/dashboards/restaurant-intelligence.jpg",
    alt: "BirVision restoran monitorinqi dashboard nümunəsi",
    details: ["Ziyarətçi axını", "Masa doluluğu", "Xidmət müddəti"],
  },
  {
    id: "02",
    eyebrow: "OFFICE INTELLIGENCE",
    title: "Ofis monitorinqi",
    description: "İşçi davranışları, zonaların aktivliyi və ofis təhlükəsizliyi üzrə aydın göstəricilər əldə edin.",
    image: "/dashboards/office-intelligence.jpg",
    alt: "BirVision ofis monitorinqi dashboard nümunəsi",
    details: ["Zona aktivliyi", "İş vaxtına riayət", "Davranış hadisələri"],
  },
  {
    id: "03",
    eyebrow: "SOCAR · FUEL RETAIL HSE",
    title: "HSE və heyət monitorinqi",
    description: "Yanacaq məntəqələrində təhlükəsizlik hadisələrini və kamera fəaliyyətini mərkəzləşdirilmiş şəkildə izləyin.",
    image: "/dashboards/fuel-retail-hse.jpg",
    alt: "BirVision SOCAR Fuel Retail HSE dashboard nümunəsi",
    details: ["Təhlükəsizlik xəbərdarlıqları", "Hadisə tarixçəsi", "Kamera statusu"],
  },
];

const processSteps = [
  {
    number: "01",
    eyebrow: "MÖVCUD İNFRASTRUKTUR",
    title: "Kameralar qoşulur",
    copy: "İşlək IP kamera infrastrukturunuz analitika platformasına qoşulur. Mövcud müşahidə sisteminizdən başlanılır.",
    points: ["IP kamera axınları", "Filial və zona bölgüsü", "Mərkəzləşdirilmiş bağlantı"],
  },
  {
    number: "02",
    eyebrow: "GÖRÜNTÜ ANALİTİKASI",
    title: "Sistem görüntünü təhlil edir",
    copy: "Video axınındakı insan, hərəkət və məkan aktivliyi biznes üçün faydalı siqnallara çevrilir.",
    points: ["Obyekt və insan aşkarlanması", "Hərəkət və zona analizi", "Davamlı görüntü emalı"],
  },
  {
    number: "03",
    eyebrow: "HADİSƏ VƏ QAYDALAR",
    title: "Vacib hadisələr seçilir",
    copy: "Mühitə uyğun qaydalar əsasında diqqət tələb edən hadisələr ayrılır, tarixçəyə yazılır və xəbərdarlığa çevrilir.",
    points: ["Riskli davranış siqnalları", "Təhlükəsizlik hadisələri", "Hadisə üzrə bildirişlər"],
  },
  {
    number: "04",
    eyebrow: "İDARƏETMƏ VƏ QƏRAR",
    title: "Nəticələr vahid paneldə",
    copy: "Komandanız filialları, göstəriciləri və hadisələri bir mərkəzdən izləyir, hesabatlarla qərar verir.",
    points: ["Canlı analitika paneli", "Filiallar üzrə müqayisə", "Hesabat və hadisə tarixçəsi"],
  },
];

const services = [
  { icon: Users, title: "Müştəri axını", desc: "Giriş-çıxış sayımı, ziyarətçi sıxlığı və pik saatların təhlili." },
  { icon: ScanEye, title: "Davranış analitikası", desc: "Məkan daxilində hərəkət, zona aktivliyi və ziyarət müddəti." },
  { icon: ShieldCheck, title: "İtki və risklərin aşkarlanması", desc: "Şübhəli və diqqət tələb edən hadisələrin müəyyən edilməsi." },
  { icon: Activity, title: "Heyət və xidmət analitikası", desc: "Xidmət zonalarının və əməliyyat proseslərinin monitorinqi." },
  { icon: ChartNoAxesCombined, title: "Analitika və hesabatlar", desc: "Vahid paneldə göstəricilər, filial müqayisələri və hesabatlar." },
  { icon: Camera, title: "Kamera inteqrasiyası", desc: "Mövcud IP kamera infrastrukturunun vahid sistemə qoşulması." },
];

const industries = [
  { icon: Store, title: "Pərakəndə satış", copy: "Ziyarətçi axını, mağaza davranışı və itkilərin azaldılması." },
  { icon: Utensils, title: "Restoran və kafelər", copy: "Masa doluluğu, xidmət keyfiyyəti və qonaq axını." },
  { icon: Building2, title: "Ofis və biznes mərkəzləri", copy: "İşçi aktivliyi, zona istifadəsi və təhlükəsizlik." },
  { icon: Fuel, title: "Yanacaq və sənaye", copy: "Əməliyyat təhlükəsizliyi və hadisələrin izlənməsi." },
];

function Logo() {
  return (
    <a className="brand" href="#top" aria-label="BirVision ana səhifə">
      <span className="brand-symbol"><i /><i /><i /><i /></span>
      <span className="brand-name">birvision</span>
      <small>by BIRLAB</small>
    </a>
  );
}

function WorkflowVisual({ active }: { active: number }) {
  return (
    <div className="workflow-visual">
      <div className="workflow-visual-head">
        <span><i className="status-dot" /> BIRVISION / İŞ AXINI</span>
        <span>MƏRHƏLƏ {String(active + 1).padStart(2, "0")} / 04</span>
      </div>
      <div className="workflow-visual-body">
        <div className={"workflow-layer camera-layer " + (active === 0 ? "is-active" : "")}>
          <div className="camera-wall">
            <div className="camera-tile camera-main">
              <span className="camera-live"><i /> CANLI</span>
              <div className="camera-scene">
                <div className="scene-shelf" />
                <div className="scene-person person-a" />
                <div className="scene-person person-b" />
                <div className="scene-floor" />
              </div>
              <small>KAMERA 01 · SATIŞ ZALI</small>
            </div>
            <div className="camera-tile camera-small">
              <div className="mini-scene"><i /><i /></div>
              <small>KAMERA 02</small>
            </div>
            <div className="camera-tile camera-small">
              <div className="mini-scene mini-scene-two"><i /><i /></div>
              <small>KAMERA 03</small>
            </div>
          </div>
          <div className="workflow-data-chip"><Camera size={14} /> 3 kamera mənbəyi <b>Qoşulub</b></div>
        </div>
        <div className={"workflow-layer detection-layer " + (active === 1 ? "is-active" : "")}>
          <div className="detection-preview">
            <div className="detection-grid" />
            <div className="detected-person detected-one"><span>İNSAN · AŞKARLANDI</span><i /></div>
            <div className="detected-person detected-two"><span>HƏRƏKƏT · İZLƏNİR</span><i /></div>
            <div className="detection-crosshair">+</div>
            <div className="detection-corner corner-a" /><div className="detection-corner corner-b" />
            <div className="detection-label">GÖRÜNTÜ EMALI</div>
          </div>
          <div className="workflow-data-chip"><ScanEye size={14} /> Görüntü təhlili <b>Aktivdir</b></div>
        </div>
        <div className={"workflow-layer events-layer " + (active === 2 ? "is-active" : "")}>
          <div className="event-console">
            <div className="event-console-head"><span>HADİSƏ MƏRKƏZİ</span><span className="event-console-count">NÜMUNƏ</span></div>
            <div className="event-console-row"><span className="event-icon event-orange"><ShieldCheck size={15} /></span><span><b>Təhlükəsizlik siqnalı</b><small>Zona üzrə qayda yoxlanılır</small></span><em>YOXLAMA</em></div>
            <div className="event-console-row"><span className="event-icon event-purple"><Eye size={15} /></span><span><b>Hərəkət aşkarlanması</b><small>Kamera 02 · Satış zalı</small></span><em>QEYD</em></div>
            <div className="event-console-row"><span className="event-icon event-green"><Check size={15} /></span><span><b>Hadisə qeydə alındı</b><small>Tarixçəyə əlavə edildi</small></span><em className="event-ok">HAZIR</em></div>
            <div className="event-console-foot"><span className="status-dot" /> Qaydalar üzrə emal davam edir</div>
          </div>
        </div>
        <div className={"workflow-layer insight-layer " + (active === 3 ? "is-active" : "")}>
          <div className="insight-dashboard">
            <div className="insight-dash-head"><b>BirVision <small>INSIGHTS</small></b><span><i /> CANLI PANEL</span></div>
            <img src="/dashboards/restaurant-intelligence.jpg" alt="BirVision analitika paneli" loading="lazy" />
            <div className="insight-dash-foot"><span>GÖSTƏRİCİLƏR</span><span>HESABAT / 01</span></div>
          </div>
          <div className="workflow-data-chip"><ChartNoAxesCombined size={14} /> Analitika paneli <b>Hazırdır</b></div>
        </div>
      </div>
      <div className="workflow-visual-foot">
        <span>GÖRÜNTÜDƏN QƏRARA</span>
        <div className="workflow-progress"><i style={{ height: ((active + 1) * 25) + "%" }} /></div>
        <span>0{active + 1} / 04</span>
      </div>
    </div>
  );
}

export default function Home() {
  const rootRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let gsapInstance: any;
    let scrollTriggerInstance: any;
    let matchMediaInstance: any;
    let lenisInstance: any;
    let tickerCallback: ((time: number) => void) | null = null;
    let context: any;

    const initAnimations = async () => {
      const [gsapModule, triggerModule, lenisModule] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (cancelled) return;

      const gsap = gsapModule.gsap;
      const ScrollTrigger = triggerModule.ScrollTrigger;
      const Lenis = lenisModule.default;
      gsapInstance = gsap;
      scrollTriggerInstance = ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let heroProduct: HTMLElement | null = null;
      let heroPointerMove: ((event: PointerEvent) => void) | undefined;
      let heroPointerLeave: (() => void) | undefined;
      if (!reduceMotion) {
        lenisInstance = new Lenis({
          autoRaf: false,
          smoothWheel: true,
          syncTouch: false,
          duration: 1.05,
          anchors: true,
        });
        lenisInstance.on("scroll", ScrollTrigger.update);
        tickerCallback = (time: number) => lenisInstance?.raf(time * 1000);
        gsap.ticker.add(tickerCallback);
        gsap.ticker.lagSmoothing(0);
      }

      context = gsap.context(() => {
        if (!reduceMotion) {
          const hero = gsap.timeline({ defaults: { ease: "power3.out" } });
          hero
            .from(".hero-eyebrow", { y: 24, autoAlpha: 0, duration: 0.7 })
            .from(".hero-title-line", { yPercent: 115, autoAlpha: 0, stagger: 0.13, duration: 0.9 }, "-=0.35")
            .from(".hero-description, .hero-actions, .hero-trust", { y: 22, autoAlpha: 0, stagger: 0.12, duration: 0.75 }, "-=0.45")
            .from(".hero-product", { y: 65, rotateY: -9, rotateX: 5, scale: 0.91, autoAlpha: 0, duration: 1.1 }, "-=0.8");

          gsap.to(".hero-product-image", {
            yPercent: -7,
            scale: 1.06,
            ease: "none",
            scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 0.8 },
          });

          gsap.to(".hero-orbit", {
            rotate: 360,
            duration: 50,
            ease: "none",
            repeat: -1,
          });

          // Pointer-driven, restrained 3D product tilt (desktop/fine pointer only).
          heroProduct = rootRef.current?.querySelector(".hero-product") as HTMLElement | null;
          const productElement = heroProduct;
          if (productElement && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            heroPointerMove = (event: PointerEvent) => {
              const bounds = productElement.getBoundingClientRect();
              const px = (event.clientX - bounds.left) / bounds.width - 0.5;
              const py = (event.clientY - bounds.top) / bounds.height - 0.5;
              gsap.to(productElement, {
                rotateY: px * 5.5,
                rotateX: py * -4.5,
                duration: 0.45,
                ease: "power2.out",
                transformPerspective: 1100,
                overwrite: "auto",
              });
            };
            heroPointerLeave = () => gsap.to(productElement, {
              rotateX: 0, rotateY: 0, duration: 0.75, ease: "elastic.out(1, 0.65)", overwrite: "auto",
            });
            productElement.addEventListener("pointermove", heroPointerMove);
            productElement.addEventListener("pointerleave", heroPointerLeave);
          }

          gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((element) => {
            gsap.fromTo(element,
              { y: 42, autoAlpha: 0 },
              {
                y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out",
                scrollTrigger: { trigger: element, start: "top 88%", toggleActions: "play none none reverse" },
              }
            );
          });

          gsap.utils.toArray<HTMLElement>(".feature-card").forEach((element, index) => {
            gsap.fromTo(element,
              { y: 48, rotateX: 5, autoAlpha: 0 },
              {
                y: 0, rotateX: 0, autoAlpha: 1, duration: 0.8, delay: index * 0.06, ease: "power3.out",
                scrollTrigger: { trigger: element, start: "top 88%", toggleActions: "play none none reverse" },
              }
            );
          });

          gsap.utils.toArray<HTMLElement>(".workflow-step").forEach((element, index) => {
            ScrollTrigger.create({
              trigger: element,
              start: "top 58%",
              end: "bottom 58%",
              onEnter: () => setActiveStep(index),
              onEnterBack: () => setActiveStep(index),
            });
          });

          gsap.fromTo(".workflow-visual",
            { y: 55, autoAlpha: 0, scale: 0.97 },
            {
              y: 0, autoAlpha: 1, scale: 1, ease: "power3.out",
              scrollTrigger: { trigger: ".workflow-section", start: "top 78%", end: "top 35%", scrub: 0.8 },
            }
          );

          gsap.to(".workflow-visual-body", {
            yPercent: -4,
            ease: "none",
            scrollTrigger: { trigger: ".workflow-section", start: "top top", end: "bottom bottom", scrub: 1 },
          });
          ScrollTrigger.create({
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => gsap.set(".scroll-progress i", { scaleX: self.progress }),
          });

          gsap.utils.toArray<HTMLElement>(".showcase-panel").forEach((panel) => {
            const image = panel.querySelector(".showcase-image");
            if (image) {
              gsap.fromTo(image,
                { clipPath: "inset(12% 8% 12% 8% round 4px)", scale: 1.08 },
                {
                  clipPath: "inset(0% 0% 0% 0% round 2px)", scale: 1,
                  scrollTrigger: { trigger: panel, start: "top 82%", end: "top 28%", scrub: 0.8 },
                }
              );
            }
          });

          gsap.to(".manifesto-orb", {
            yPercent: 25,
            xPercent: -8,
            ease: "none",
            scrollTrigger: { trigger: ".manifesto-section", start: "top bottom", end: "bottom top", scrub: 1 },
          });

          gsap.utils.toArray<HTMLElement>(".industry-card").forEach((card, index) => {
            gsap.fromTo(card,
              { y: 38, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.75, delay: index * 0.07, ease: "power3.out",
                scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none reverse" } }
            );
          });

          gsap.from(".contact-heading-line", {
            yPercent: 110, autoAlpha: 0, stagger: 0.12, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: ".contact-section", start: "top 72%", toggleActions: "play none none reverse" },
          });
        }

        const showcaseStage = rootRef.current?.querySelector(".showcase-stage");
        const showcaseTrack = rootRef.current?.querySelector(".showcase-track");
        const panels = showcaseTrack ? gsap.utils.toArray<HTMLElement>(".showcase-panel", showcaseTrack) : [];

        if (showcaseStage && showcaseTrack && panels.length) {
          matchMediaInstance = gsap.matchMedia();
          matchMediaInstance.add("(min-width: 901px)", () => {
            if (reduceMotion) return;
            const distance = () => Math.max(0, (showcaseTrack as HTMLElement).scrollWidth - window.innerWidth);
            gsap.to(showcaseTrack, {
              x: () => -distance(),
              ease: "none",
              scrollTrigger: {
                trigger: showcaseStage,
                start: "top top",
                end: () => "+=" + distance(),
                pin: showcaseStage,
                scrub: 1.05,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });
          });
          matchMediaInstance.add("(max-width: 900px)", () => {
            panels.forEach((panel) => {
              gsap.fromTo(panel,
                { y: 38, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.85, ease: "power3.out",
                  scrollTrigger: { trigger: panel, start: "top 88%", toggleActions: "play none none reverse" } }
              );
              const image = panel.querySelector(".showcase-image img");
              if (image && !reduceMotion) {
                gsap.fromTo(image, { yPercent: 5, scale: 1.06 }, {
                  yPercent: -3, scale: 1, ease: "none",
                  scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: 0.7 },
                });
              }
            });
          });

        }
      }, rootRef.current || document.body);

      ScrollTrigger.refresh();
      const refreshAfterLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", refreshAfterLoad);
      const removeHeroPointer = () => {
        if (heroProduct) {
          heroProduct.removeEventListener("pointermove", heroPointerMove as EventListener);
          heroProduct.removeEventListener("pointerleave", heroPointerLeave as EventListener);
        }
        window.removeEventListener("load", refreshAfterLoad);
      };
      return removeHeroPointer;
    };

    let removeLoadListener: (() => void) | undefined;
    initAnimations().then((cleanup) => { removeLoadListener = cleanup || undefined; }).catch((error) => {
      console.error("BirVision animation setup failed:", error);
    });

    return () => {
      cancelled = true;
      removeLoadListener?.();
      context?.revert();
      matchMediaInstance?.revert();
      if (tickerCallback && gsapInstance) gsapInstance.ticker.remove(tickerCallback);
      lenisInstance?.destroy();
      scrollTriggerInstance?.refresh();
    };
  }, []);

  useEffect(() => {
    if (!activeStep) return;
    let gsap: any;
    let cancelled = false;
    import("gsap").then((module) => {
      if (cancelled) return;
      gsap = module.gsap;
      const activeLayer = document.querySelector(".workflow-layer.is-active");
      if (activeLayer) {
        gsap.fromTo(activeLayer, { autoAlpha: 0, y: 16, scale: 0.975 }, {
          autoAlpha: 1, y: 0, scale: 1, duration: 0.48, ease: "power3.out", overwrite: true,
        });
      }
    });
    return () => { cancelled = true; };
  }, [activeStep]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main id="top" ref={rootRef}>
      <div className="scroll-progress"><i /></div>
      <header className="site-header">
        <div className="nav-wrap">
          <Logo />
          <nav className={menuOpen ? "nav-links is-open" : "nav-links"}>
            <a href="#platform" onClick={closeMenu}>Platforma</a>
            <a href="#solutions" onClick={closeMenu}>Həllər</a>
            <a href="#industries" onClick={closeMenu}>Sahələr</a>
            <a href="#about" onClick={closeMenu}>İş prinsipi</a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Təqdimat istəyin <ArrowUpRight size={15} /></a>
          </nav>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menyunu aç">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-copy-wrap">
          <div className="hero-eyebrow"><i /> KAMERA ƏSASLI BİZNES ANALİTİKASI <span /></div>
          <h1 className="hero-title">
            <span className="hero-title-line">Kameralarınız</span>
            <span className="hero-title-line">daha çox <em>görsün.</em></span>
            <span className="hero-title-line">Siz daha yaxşı</span>
            <span className="hero-title-line"><em>qərar verin.</em></span>
          </h1>
          <p className="hero-description">BirVision mövcud kamera görüntülərini biznes analitikasına çevirir. Müştəri axınını anlayın, riskləri vaxtında görün və bütün məkanlarınızı vahid platformadan idarə edin.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#workflow">Necə işlədiyini görün <ArrowDownRight size={17} /></a>
            <a className="button-quiet" href="#contact">Təqdimat istəyin <ArrowUpRight size={16} /></a>
          </div>
          <div className="hero-trust"><span><i /> Mövcud kameralarla inteqrasiya</span><span>01 / GÖRÜNTÜ ANALİTİKASI</span></div>
        </div>
        <div className="hero-product">
          <div className="hero-product-top">
            <span><i className="brand-mini" /> BIRVISION <small>ANALİTİKA PLATFORMASI</small></span>
            <span className="hero-live"><i /> NÜMUNƏ PANEL</span>
          </div>
          <div className="hero-product-window">
            <div className="hero-product-toolbar"><span>RESTAURANT INTELLIGENCE</span><span>ÜMUMİ BAXIŞ <ChevronRight size={11} /></span></div>
            <img className="hero-product-image" src="/dashboards/restaurant-intelligence.jpg" alt="BirVision restoran analitikası dashboard nümunəsi" fetchPriority="high" />
          </div>
          <div className="hero-product-foot">
            <div><span className="hero-mini-label">ZİYARƏTÇİ AXINI</span><b>1,248 <small>nümunə göstərici</small></b></div>
            <div><span className="hero-mini-label">MASA DOLULUĞU</span><b>78.4%</b></div>
            <div><span className="hero-mini-label">XİDMƏT MÜDDƏTİ</span><b>4.2 dəq</b></div>
          </div>
          <div className="hero-float-tag hero-float-top"><span className="hero-float-mark"><ScanEye size={15} /></span><span><small>VISION SIGNAL</small><b>Zone active</b></span><i /></div>
          <div className="hero-float-tag hero-float-bottom"><span className="hero-float-mark hero-float-orange"><ChartNoAxesCombined size={15} /></span><span><small>BUSINESS INSIGHT</small><b>+12.6% <em>sample</em></b></span></div>
          <span className="hero-product-index">BIRVISION / INSIGHTS / 001</span>
          <div className="hero-orbit" />
        </div>
        <div className="hero-scroll-cue"><span>DAHA ƏTRAFLI KƏŞF EDİN</span><ArrowDown size={15} /></div>
      </section>

      <section className="intro-section section-pad" id="platform">
        <div className="section-kicker"><span>01 / PLATFORMANIN FƏRQİ</span><span>GÖRÜNTÜDƏN MƏLUMATA</span></div>
        <div className="intro-grid">
          <div className="intro-statement gsap-reveal"><h2>Sadəcə kamera qeydi deyil.<br /><em>Biznes üçün anlayış.</em></h2></div>
          <div className="intro-explainer gsap-reveal">
            <span className="micro-label">BIRVISION NƏ EDİR?</span>
            <h3>Gündəlik əməliyyatlarda gözdən qaçan məqamları üzə çıxarır.</h3>
            <p>Ənənəvi müşahidə sistemləri görüntünü saxlayır. BirVision isə görüntüdə baş verənləri təhlil edərək ziyarətçi, məkan, davranış və təhlükəsizlik barədə ölçülə bilən məlumat yaradır.</p>
            <a href="#workflow" className="text-link">İŞ PRİNSİPİNƏ BAXIN <ArrowRight size={15} /></a>
          </div>
        </div>
        <div className="intro-marquee" aria-label="BirVision imkanları">
          <div><span>MÜŞTƏRİ AXINI</span><i>✳</i><span>DAVRANIŞ ANALİTİKASI</span><i>✳</i><span>HADİSƏ AŞKARLANMASI</span><i>✳</i><span>FİLİAL HESABATLARI</span><i>✳</i></div>
          <div aria-hidden="true"><span>MÜŞTƏRİ AXINI</span><i>✳</i><span>DAVRANIŞ ANALİTİKASI</span><i>✳</i><span>HADİSƏ AŞKARLANMASI</span><i>✳</i><span>FİLİAL HESABATLARI</span><i>✳</i></div>
        </div>
      </section>

      <section className="workflow-section section-pad" id="workflow">
        <div className="section-kicker"><span>02 / NECƏ İŞLƏYİR?</span><span>KAMERADAN QƏRARA</span></div>
        <div className="workflow-heading gsap-reveal">
          <h2>Bir sistem.<br /><em>Dörd aydın mərhələ.</em></h2>
          <p>BirVision-un iş prinsipi: görüntü mənbəyindən başlayaraq analitik nəticəyə qədər bütün axını izləyin.</p>
        </div>
        <div className="workflow-layout">
          <div className="workflow-visual-column">
            <WorkflowVisual active={activeStep} />
            <div className="workflow-visual-caption"><span>CANLI İŞ AXINI</span><span>SCROLL İLƏ MƏRHƏLƏLƏRİ DƏYİŞİN</span></div>
          </div>
          <div className="workflow-steps">
            {processSteps.map((step, index) => (
              <button
                type="button"
                className={"workflow-step " + (activeStep === index ? "is-current" : "")}
                key={step.number}
                onClick={() => setActiveStep(index)}
              >
                <span className="workflow-step-number">{step.number}</span>
                <span className="workflow-step-content">
                  <small>{step.eyebrow}</small>
                  <b>{step.title}</b>
                  <span>{step.copy}</span>
                  <i>{step.points.map((point) => <em key={point}><Check size={12} /> {point}</em>)}</i>
                </span>
                <ChevronRight className="workflow-step-arrow" size={17} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="showcase-section" id="insights">
        <div className="showcase-intro section-pad">
          <div className="section-kicker"><span>03 / REAL MƏHSUL GÖRÜNÜŞÜ</span><span>BİRVISION INSIGHTS</span></div>
          <div className="showcase-intro-grid">
            <h2>Bir platforma.<br /><em>Çox istiqamətli analitika.</em></h2>
            <p>Fərqli sahələr üçün hazırlanmış real dashboard nümunələri. Hər panel öz əməliyyat mühitinin vacib göstəricilərini göstərir.</p>
          </div>
        </div>
        <div className="showcase-stage">
          <div className="showcase-track">
            {dashboards.map((item) => (
              <article className="showcase-panel" key={item.id}>
                <div className="showcase-panel-copy">
                  <span className="showcase-number">{item.id} / 03</span>
                  <small>{item.eyebrow}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="showcase-points">{item.details.map((detail) => <span key={detail}><Check size={13} /> {detail}</span>)}</div>
                  <a href="#contact" className="text-link">BU SAHƏ ÜZRƏ MƏLUMAT <ArrowUpRight size={15} /></a>
                </div>
                <div className="showcase-image">
                  <div className="showcase-image-bar"><span><i /> BIRVISION / {item.eyebrow}</span><span>NÜMUNƏ DASHBOARD</span></div>
                  <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                  <div className="showcase-image-foot"><span>{item.title}</span><span>{item.id} — 03</span></div>
                </div>
              </article>
            ))}
          </div>
          <div className="showcase-progress"><span>SAHƏLƏR ARASINDA KEÇİD</span><i><b /></i><span>01 — 03</span></div>
        </div>
        <div className="showcase-mobile-note"><ArrowRight size={14} /> Dashboard-ları sürüşdürərək və ya aşağı enərək kəşf edin</div>
      </section>

      <section className="services-section section-pad" id="solutions">
        <div className="section-kicker"><span>04 / PLATFORMANIN İMKANLARI</span><span>BİZNESİNİZƏ UYĞUN ANALİTİKA</span></div>
        <div className="services-heading gsap-reveal"><h2>Vacib olanı<br /><em>görünən edin.</em></h2><p>BirVision görüntü analitikasını gündəlik idarəetmədə istifadə oluna bilən konkret imkanlara çevirir.</p></div>
        <div className="services-list">
          {services.map((service, index) => {
            const Icon = service.icon;
            return <article className="service-item" key={service.title}>
              <span className="service-index">0{index + 1}</span>
              <span className="service-symbol"><span className="icon-3d-shell"><Icon size={21} strokeWidth={1.65} /></span></span>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <ArrowUpRight className="service-open" size={18} />
            </article>;
          })}
        </div>
      </section>

      <section className="manifesto-section">
        <div className="manifesto-orb manifesto-orb-one" /><div className="manifesto-orb manifesto-orb-two" />
        <div className="manifesto-inner gsap-reveal">
          <span className="micro-label">BİRVISION YANAŞMASI / 05</span>
          <h2>Görüntünü izləməkdən<br /><em>onu anlamağa keçin.</em></h2>
          <p>Çünki daha yaxşı qərarlar, əvvəlcə daha aydın mənzərə ilə başlayır.</p>
          <a href="#contact" className="manifesto-link">BİZİMLƏ MÜZAKİRƏ EDİN <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <section className="industries-section section-pad" id="industries">
        <div className="section-kicker"><span>06 / İSTİFADƏ SAHƏLƏRİ</span><span>FƏRQLİ MÜHİTLƏR, VAHİD PLATFORMА</span></div>
        <div className="industries-heading gsap-reveal"><h2>Harada fəaliyyət<br /><em>göstərirsiniz?</em></h2><p>Analitika yanaşması məkanın ehtiyacına uyğunlaşır. Platformanın tətbiq oluna bildiyi əsas sahələr.</p></div>
        <div className="industries-grid">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return <article className="industry-card" key={industry.title}>
              <div className="industry-card-top"><span>0{index + 1}</span><Icon size={22} /></div>
              <h3>{industry.title}</h3>
              <p>{industry.copy}</p>
              <a href="#contact" aria-label={industry.title + " haqqında danışaq"}><ArrowUpRight size={17} /></a>
            </article>;
          })}
        </div>
      </section>

      <section className="recognition-section section-pad">
        <div className="section-kicker"><span>07 / TANINMA</span><span>İNNOVASİYA VƏ TƏTBİQ</span></div>
        <div className="recognition-layout gsap-reveal">
          <h2>Real problemlər.<br /><em>Real tətbiqlər.</em></h2>
          <div className="recognition-items">
            <div><span>01</span><b>ABB Innovation</b><small>1-Cİ YER</small><ArrowUpRight size={16} /></div>
            <div><span>02</span><b>Veysəloğlu SID</b><small>2-Cİ YER</small><ArrowUpRight size={16} /></div>
            <div><span>03</span><b>SOCAR WIN</b><small>OPEN INNOVATION PROGRAM</small><ArrowUpRight size={16} /></div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-topline"><span>08 / NÖVBƏTİ ADDIM</span><span>BAKI · AZƏRBAYCAN</span></div>
        <div className="contact-main">
          <span className="micro-label">BİRVISION İLƏ TANİŞ OLUN</span>
          <h2><span className="contact-heading-line">Biznesinizi</span><span className="contact-heading-line"><em>daha aydın görün.</em></span></h2>
          <p>Məkanınız, kameralarınız və ehtiyac duyduğunuz analitika barədə danışaq. BirVision-un əməliyyatlarınıza necə uyğunlaşa biləcəyini birlikdə nəzərdən keçirək.</p>
          <a href="mailto:hello@birvision.co?subject=BirVision%20-%20T%C9%99qdimat%20sor%C4%9Fusu" className="contact-button">Təqdimat istəyin <ArrowUpRight size={18} /></a>
        </div>
        <div className="contact-bottom"><Logo /><a href="mailto:hello@birvision.co">HELLO@BIRVISION.CO <ArrowUpRight size={14} /></a><span>© 2026 BIRVISION. BÜTÜN HÜQUQLAR QORUNUR.</span></div>
      </section>
      <footer className="site-footer"><span>GÖRÜNTÜDƏN ANLAYIŞA.</span><a href="#top">SƏHİFƏNİN ƏVVƏLİNƏ ↑</a></footer>
    </main>
  );
}
