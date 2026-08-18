"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";

const heroData = [
  { image: "/hero-poodle.png", tag: "宠物的温柔护理师", title: <>洗掉小烦恼，<br />抱回一团<em>香香</em>。</>, desc: "低敏洗护、耐心安抚与专属造型，让每一只毛孩子都舒舒服服，漂亮回家。" },
  { image: "/hero-bichon.png", tag: "蓬松感护理专家", title: <>云朵般柔软，<br />每一抱都<em>治愈</em>。</>, desc: "分层清洁与细致吹护，照顾敏感肌肤，也让蓬松柔软保持得更久。" },
  { image: "/hero-golden.png", tag: "大朋友也能很轻松", title: <>体型不设限，<br />温柔始终<em>在线</em>。</>, desc: "宽敞洗护空间与一对一陪伴，为中大型犬提供从容、安心的舒适体验。" },
];

const services = [
  ["✂️", "精致造型", "与美容师充分沟通，结合品种特点和日常习惯，定制耐看又好打理的造型。", "168"],
  ["🫧", "基础香香浴", "皮毛检测、深层清洁、护毛吹整、耳道护理、指甲修剪与脚底毛处理。", "100"],
  ["🌿", "皮毛 SPA", "精选天然植物配方，舒缓干燥、打结与敏感问题，还原蓬松柔亮的健康状态。", "128"],
];

const steps = [
  ["01 / 预约", "告诉我们它的情况", "品种、体型、毛发状况和特殊习惯，我们提前做好准备。"],
  ["02 / 检查", "健康与情绪评估", "检查皮肤、耳道与毛发，确认适合的产品与服务节奏。"],
  ["03 / 洗护", "温柔慢洗慢吹", "一对一陪伴，不赶时间，不进烘干箱，舒适感优先。"],
  ["04 / 回家", "交付护理小报告", "同步本次情况与居家建议，漂漂亮亮、安心回家。"],
];

function Brand() {
  return <a className="brand" href="#top"><span className="brand-mark">●</span><span>毛球日记<small>FURRY DIARY</small></span></a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [switching, setSwitching] = useState(false);
  const [formNote, setFormNote] = useState("");
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(0);

  const showHero = useCallback((next: number) => {
    const target = (next + heroData.length) % heroData.length;
    if (target === heroIndex) return;
    setSwitching(true);
    window.setTimeout(() => { setHeroIndex(target); setSwitching(false); }, 220);
  }, [heroIndex]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => showHero(heroIndex + 1), 5500);
    return () => window.clearInterval(timer);
  }, [heroIndex, paused, showHero]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const pet = new FormData(form).get("pet");
    setFormNote(`收到啦！我们会尽快联系你确认 ${pet} 的洗护时间。`);
    form.reset();
  }

  const currentHero = heroData[heroIndex];

  return <>
    <header className="wrap nav">
      <Brand />
      <nav className={`links${menuOpen ? " open" : ""}`} id="navLinks">
        {[['services','洗护服务'],['about','关于我们'],['process','安心流程'],['location','门店位置'],['reviews','客户评价']].map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <a className="nav-cta" href="#booking">立即预约</a>
      <button className="menu" type="button" aria-label="打开菜单" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>☰</button>
    </header>
    <main id="top">
      <section className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={event => { touchStart.current = event.changedTouches[0].clientX; }} onTouchEnd={event => { const distance = event.changedTouches[0].clientX - touchStart.current; if (Math.abs(distance) > 45) showHero(heroIndex + (distance < 0 ? 1 : -1)); }}>
        <div className="hero-slides" aria-hidden="true">{heroData.map((item, index) => <div key={item.image} className={`hero-slide${index === heroIndex ? " active" : ""}`} style={{ backgroundImage: `url(${item.image})` }} />)}</div>
        <div className="hero-content"><div className={`hero-copy${switching ? " switching" : ""}`}><span className="eyebrow">{currentHero.tag}</span><h1>{currentHero.title}</h1><p>{currentHero.desc}</p><div className="hero-actions"><a className="primary" href="#booking">预约洗护&nbsp; →</a><a className="text-link" href="#services">查看服务项目</a></div><div className="trust"><span>一宠一消毒</span><span>全程可视</span><span>温和低敏</span></div></div></div>
        <div className="carousel-ui" aria-label="首屏轮播控制"><button className="carousel-arrow" type="button" aria-label="上一张" onClick={() => showHero(heroIndex - 1)}>←</button><div className="carousel-dots">{heroData.map((_, index) => <button key={index} type="button" className={`carousel-dot${index === heroIndex ? " active" : ""}`} aria-label={`查看第 ${index + 1} 张`} onClick={() => showHero(index)} />)}</div><button className="carousel-arrow" type="button" aria-label="下一张" onClick={() => showHero(heroIndex + 1)}>→</button></div>
      </section>

      <section className="wrap" id="services"><div className="section-head reveal"><div><div className="kicker">OUR SERVICES</div><h2>不只是洗干净，<br />更是被温柔对待</h2></div><p>根据毛发、肤质和性格定制护理方案。全程不使用烘干箱，手工吹护，减少应激。</p></div><div className="services">{services.map(([icon, title, text, price]) => <article className="service-card reveal" key={title}><div className="icon">{icon}</div><h3>{title}</h3><p>{text}</p><div className="bottom"><div className="price"><strong>¥{price}</strong><small> 起</small></div><a className="arrow" href="#booking" aria-label={`预约${title}`}>↗</a></div></article>)}</div></section>

      <section className="wrap" id="about"><div className="story reveal"><div><div className="kicker">WHY FURRY DIARY</div><h2>我们懂毛孩子，<br />也懂你的牵挂。</h2><p>从进门时的情绪观察，到离店后的护理建议，每个细节都有记录。美容不是流水线作业，我们愿意花时间，和它慢慢成为朋友。</p></div><div className="stats"><div className="stat"><strong>8年+</strong><span>专业洗护经验</span></div><div className="stat"><strong>12,600</strong><span>次温柔服务</span></div><div className="stat"><strong>4.9</strong><span>门店真实评分</span></div><div className="stat"><strong>100%</strong><span>过程透明可视</span></div></div></div></section>

      <section className="wrap" id="process"><div className="section-head reveal"><div><div className="kicker">OUR PROCESS</div><h2>四步，安心变香香</h2></div></div><div className="process">{steps.map(([num, title, text]) => <div className="step reveal" key={num}><span className="num">{num}</span><h3>{title}</h3><p>{text}</p></div>)}</div></section>

      <section className="wrap location" id="location"><div className="location-card reveal"><div className="location-info"><div className="kicker">COME SAY HELLO</div><h2>带上毛孩子，<br />来店里找我们吧</h2><p className="location-address">山东省日照市五莲县<br />富强路与文化路交叉口东南角</p><p className="location-tip">认准十字路口东南方向的“毛球日记”。到店前预约，可为毛孩子预留更从容的洗护时间。</p><div className="location-actions"><a className="primary" href="https://uri.amap.com/search?keyword=%E4%BA%94%E8%8E%B2%E5%8E%BF%E5%AF%8C%E5%BC%BA%E8%B7%AF%E4%B8%8E%E6%96%87%E5%8C%96%E8%B7%AF%E4%BA%A4%E5%8F%89%E5%8F%A3" target="_blank" rel="noopener noreferrer">打开地图导航&nbsp; →</a><span className="location-hours">每日 09:30 — 20:00</span></div></div><div className="mini-map" role="img" aria-label="毛球日记位于五莲县富强路与文化路交叉口东南角的示意地图"><span className="map-corner">🐾 门店就在东南角</span><i className="map-park park-one" /><i className="map-park park-two" /><i className="map-block block-a" /><i className="map-block block-b" /><span className="road-label road-fu">富强路</span><span className="road-label road-wen">文化路</span><div className="store-pin"><div className="pin-dot"><span>🐶</span></div><div className="pin-label"><strong>毛球日记</strong><small>宠物洗护 · 东南角</small></div></div></div></div></section>

      <section className="wrap testimonial" id="reviews"><div className="quote reveal"><div><div className="stars">★★★★★</div><blockquote>“以前洗澡总是紧张发抖，来到这里居然主动摇尾巴。美容师很有耐心，还会发过程视频，接它的时候香香软软，像一朵小云！”</blockquote><div className="customer">豆包妈妈 · 迷你比熊 · 到店 16 次</div></div><form className="booking" id="booking" onSubmit={submitBooking}><h3>为毛孩子预约</h3><div className="field"><input type="text" name="pet" placeholder="宠物名字" required /></div><div className="field"><select name="service" required defaultValue=""><option value="" disabled>选择服务项目</option><option>基础香香浴</option><option>精致造型</option><option>皮毛 SPA</option></select></div><div className="field"><input type="tel" name="phone" placeholder="联系电话" required /></div><button className="primary" type="submit">提交预约</button><p className="form-note" aria-live="polite">{formNote}</p></form></div></section>
    </main>
    <footer><div className="wrap footer-row"><Brand /><div className="footer-meta">营业时间 09:30 — 20:00<br />山东省日照市五莲县富强路与文化路交叉口东南角</div></div></footer>
  </>;
}
