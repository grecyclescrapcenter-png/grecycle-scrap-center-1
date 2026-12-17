const html = htm.bind(React.createElement);
const { useState, useEffect } = React;
const PHONE = "+918855884582";
const wa = (m) => "https://wa.me/918855884582?text=" + encodeURIComponent(m);
const rates = [["Tyre",5],["Newspaper",13],["Carton",8],["Mixed Plastic",10],["Books",12],["Iron",26],["Tin",15],["Aluminium",170],["Steel",45],["Brass",500],["Copper",800],["AC 1 Ton",2500,1],["AC 1.5 Ton",3000,1],["AC 2 Ton",4000,1],["Single Door Refrigerator",500,1],["Double Door Refrigerator",800,1]];
const items = ["Iron","Aluminium","Copper","Brass","Steel","Newspaper","Books","Cardboard","Plastic","E-Waste","Computers","Batteries","AC","Refrigerators","Wire and Cable"];
const featuredProducts = [
  {name:"Split or window AC",note:"1, 1.5 or 2 ton",price:"₹2,500 to ₹4,000",unit:"per piece",alt:"Window air conditioner"},
  {name:"Fridge, single door",note:"",price:"₹400 to ₹700",unit:"per piece",alt:"Single door refrigerator"},
  {name:"Laptop",note:"",price:"₹550",unit:"per piece",alt:"Laptop computer"},
  {name:"Desktop CPU",note:"",price:"₹400",unit:"per piece",alt:"Desktop computer tower"},
  {name:"Newspaper",note:"",price:"₹15",unit:"per kg",alt:"Stack of old newspapers"},
  {name:"Iron scrap",note:"Lokhand, MS",price:"₹26 to ₹30",unit:"per kg",alt:"Iron scrap metal pieces"},
  {name:"Copper scrap",note:"Tamba",price:"₹810 to ₹1,000",unit:"per kg",alt:"Copper pipes and scrap"},
  {name:"Battery scrap (inverter, UPS)",note:"",price:"₹90",unit:"per kg",alt:"Inverter battery"},
  {name:"Cardboard and cartons",note:"Puttha",price:"₹8",unit:"per kg",alt:"Stacked cardboard sheets"}
];
const areas = "Pimpri Gaon, Pimpri Colony, Chinchwad, Bhosari, Akurdi, Nigdi, Rahatani, Pimple Saudagar, Wakad, Thergaon, Kalewadi, Pimple Gurav, Pimple Nilakh, Bhosari MIDC, Moshi, Chikhali, Ravet, Punawale, Tathawade, Aundh, Baner, Hinjewadi";
const faqs = [["Is doorstep pickup free?","Yes. Share your area and items so we can confirm the visit."],["How is the price decided?","By material, quality, quantity and the market rate that day."],["Do you collect from factories and offices?","Yes, including bulk lots."]];

function Rates() {
  const [q, setQ] = useState("");
  return html`<section id="rates"><h2>Scrap Rates</h2>
    <input aria-label="Search scrap item" placeholder="Search scrap item" value=${q} onChange=${e => setQ(e.target.value)} />
    <div className="grid">${rates.filter(r => r[0].toLowerCase().includes(q.toLowerCase())).map(([n, p, piece]) => html`
      <div className="card" key=${n}><h3>${n}</h3><p className="price">₹${p.toLocaleString("en-IN")}/${piece ? "piece" : "kg"}</p><a href=${wa("What is today's price for " + n + "?")}>WhatsApp enquiry</a></div>`)}</div>
    <p>Prices may change depending on quality, quantity and current market rates. Contact us for today's price.</p></section>`;
}

function Form() {
  const [error, setError] = useState("");
  function send(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    if (!d.Name.trim() || !d.Address.trim() || !/^(\+?91)?[6-9]\d{9}$/.test(d.Phone.replace(/[\s-]/g, "")))
      return setError("Enter your name, a valid mobile number and the pickup address.");
    setError("");
    location.href = wa("Pickup enquiry\n" + Object.entries(d).map(x => x.join(": ")).join("\n"));
  }
  return html`<section id="contact"><h2>Get Free Pickup</h2><form onSubmit=${send} noValidate>
    <input name="Name" placeholder="Your name" aria-label="Your name" />
    <input name="Phone" type="tel" placeholder="Phone number" aria-label="Phone number" />
    <select name="Category" aria-label="Scrap category">${items.map(i => html`<option key=${i}>${i}</option>`)}</select>
    <input name="Quantity" placeholder="Approximate quantity" aria-label="Approximate quantity" />
    <textarea name="Address" placeholder="Pickup address" aria-label="Pickup address"></textarea>
    <textarea name="Message" placeholder="Additional message" aria-label="Additional message"></textarea>
    <button className="btn">Send on WhatsApp</button><p role="alert">${error}</p></form></section>`;
}

function App() {
  useEffect(() => {
    const hero = document.querySelector('.hero');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const siteHeader = document.querySelector('.site-header');
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = mainNav ? Array.from(mainNav.querySelectorAll('a[href^="#"]')) : [];
    const closeMenu = () => {
      if (!siteHeader || !navToggle) return;
      siteHeader.classList.remove('menu-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation menu');
    };
    const toggleMenu = () => {
      if (!siteHeader || !navToggle) return;
      const open = siteHeader.classList.toggle('menu-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    };
    if (navToggle) navToggle.addEventListener('click', toggleMenu);
    navLinks.forEach(link => link.addEventListener('click', closeMenu));
    const updateHeader = () => { if (siteHeader) siteHeader.classList.toggle('is-scrolled', window.scrollY > 24); };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    if (navLinks.length && 'IntersectionObserver' in window) {
      const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const active = navLinks.find(link => link.getAttribute('href') === '#' + entry.target.id);
        if (active) {
          navLinks.forEach(link => link.classList.toggle('is-active', link === active));
          navLinks.forEach(link => link.removeAttribute('aria-current'));
          active.setAttribute('aria-current', 'location');
        }
      }), { rootMargin: '-22% 0px -68% 0px', threshold: 0 });
      navLinks.forEach(link => { const section = document.querySelector(link.getAttribute('href')); if (section) sectionObserver.observe(section); });
    }
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const about = document.querySelector('.about-section');
    if (about && 'IntersectionObserver' in window && !reduce) {
      const aboutObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          aboutObserver.unobserve(entry.target);
        }
      }), { threshold: 0.14 });
      about.querySelectorAll('.about-reveal, .about-highlight').forEach((el, index) => {
        el.style.setProperty('--about-delay', (index * 75) + 'ms');
        el.classList.add('about-motion');
        aboutObserver.observe(el);
      });
    }
    const aboutImage = about && about.querySelector('.about-image-wrap');
    if (aboutImage && fine && !reduce) {
      let aboutFrame = 0;
      const tiltAbout = event => {
        if (aboutFrame) cancelAnimationFrame(aboutFrame);
        aboutFrame = requestAnimationFrame(() => {
          const r = aboutImage.getBoundingClientRect();
          const x = (event.clientX - r.left) / r.width - .5;
          const y = (event.clientY - r.top) / r.height - .5;
          aboutImage.style.transform = 'perspective(1100px) rotateX(' + (-y * 3.5).toFixed(2) + 'deg) rotateY(' + (x * 4.5).toFixed(2) + 'deg)';
        });
      };
      const resetAbout = () => { aboutImage.style.transform = ''; };
      aboutImage.addEventListener('pointermove', tiltAbout, { passive: true });
      aboutImage.addEventListener('pointerleave', resetAbout);
      aboutImage.dataset.tiltReady = 'true';
    }

    const reviewCards = document.querySelectorAll('.review-reveal');
    if ('IntersectionObserver' in window && !reduce) {
      const reviewsObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          reviewsObserver.unobserve(entry.target);
        }
      }), { threshold: 0.12 });
      reviewCards.forEach((el, index) => {
        el.style.transitionDelay = (index * 75) + 'ms';
        reviewsObserver.observe(el);
      });
    } else reviewCards.forEach(el => el.classList.add('is-visible'));

    const card = document.querySelector('.hero-benefits');
    const copy = document.querySelector('.hero-copy');
    if (!hero) return;
    const targets = hero.querySelectorAll('.hero-copy > *, .hero-benefits');
    if ('IntersectionObserver' in window && !reduce) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      }), { threshold: 0.12 });
      targets.forEach(el => { el.classList.add('motion-reveal'); observer.observe(el); });
    } else targets.forEach(el => el.classList.add('is-visible'));
    if (reduce || !fine) return;
    let frame = 0;
    const move = event => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        hero.style.setProperty('--pointer-x', x.toFixed(3));
        hero.style.setProperty('--pointer-y', y.toFixed(3));
        if (card) card.style.transform = 'perspective(1100px) rotateX(' + (-y*7).toFixed(2) + 'deg) rotateY(' + (x*9).toFixed(2) + 'deg) translate3d(' + (x*5).toFixed(1) + 'px,' + (y*5).toFixed(1) + 'px,0)';
        if (copy) copy.style.transform = 'translate3d(' + (x*-5).toFixed(1) + 'px,' + (y*-4).toFixed(1) + 'px,0)';
      });
    };
    const leave = () => { hero.style.setProperty('--pointer-x','0'); hero.style.setProperty('--pointer-y','0'); if(card) card.style.transform=''; if(copy) copy.style.transform=''; };
    const scroll = () => { const rect=hero.getBoundingClientRect(); hero.style.setProperty('--scroll-shift', Math.max(-24,Math.min(24,-rect.top*.08))+'px'); };
    hero.addEventListener('pointermove',move,{passive:true}); hero.addEventListener('pointerleave',leave);
    window.addEventListener('scroll',scroll,{passive:true});
    return () => { hero.removeEventListener('pointermove',move); hero.removeEventListener('pointerleave',leave); window.removeEventListener('scroll',scroll); window.removeEventListener('scroll',updateHeader); if (navToggle) navToggle.removeEventListener('click', toggleMenu); navLinks.forEach(link => link.removeEventListener('click', closeMenu)); closeMenu(); if(frame) cancelAnimationFrame(frame); };
  }, []);
  return html`<div>
    <header className="site-header">
      <a className="site-brand" href="#home" aria-label="Grecycle home">Grecycle</a>
      <button className="nav-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="grecycle-main-nav"><span></span><span></span><span></span></button>
      <nav id="grecycle-main-nav" className="main-nav" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#buy">What we buy</a>
        <a href="#rates">Scrap rates</a>
        <a href="#about">About</a>
        <a href="https://www.google.com/search?q=Grecycle+Scrap+Center+reviews" target="_blank" rel="noopener noreferrer">Reviews</a>
        <a href="#areas">Areas</a>
        <a href="#faq">FAQ</a>
      </nav>
      <a className="nav-call" href={"tel:" + PHONE}>Call Now <span aria-hidden="true">☎</span></a>
    </header>
    <section id="home" className="hero" aria-label="Grecycle Scrap Center introduction">
      <div className="hero-backdrop" aria-hidden="true"></div><div className="hero-ambient" aria-hidden="true"></div><div className="hero-particles" aria-hidden="true"></div>
      <div className="hero-copy">
        <div className="hero-eyebrow"><span className="status-dot"></span> FREE DOORSTEP SCRAP PICKUP</div>
        <h1><span className="hero-word">Your</span> <span className="hero-word">trusted</span> <span className="hero-word">scrap</span> <span className="hero-word">dealer</span> <span className="hero-word">for</span> <span className="hero-word">all</span> <span className="hero-word">of</span> <span className="hero-word">Pune</span> <span className="hero-word">and</span> <span className="hero-word">PCMC</span></h1>
        <p>We buy scrap from homes, offices and businesses — from old ACs and computers to metal, paper and appliances. Tell us what you have, and our team will arrange a convenient pickup.</p>
        <div className="hero-actions">
          <a className="hero-call" href=${"tel:" + PHONE}>Call for Free Pickup <span aria-hidden="true">↗</span></a>
          <a className="hero-whatsapp" href=${wa("Hello Grecycle, I want to sell scrap.")}>WhatsApp Us <span aria-hidden="true">◉</span></a>
        </div>
        <div className="hero-trust"><span className="trust-stars" aria-hidden="true">★★★★★</span><span>Local scrap pickup across Pune &amp; Pimpri-Chinchwad</span></div>
      </div>
      <aside className="hero-benefits" aria-label="Pickup benefits">
        <div className="benefit"><span className="check">✓</span><span>Home, office and factory scrap collection</span></div>
        <div className="benefit"><span className="check">✓</span><span>We help with bulky items like ACs and appliances</span></div>
        <div className="benefit"><span className="check">✓</span><span>Free doorstep pickup</span></div>
        <div className="benefit"><span className="check">✓</span><span>Transparent weighing and prompt payment</span></div>
      </aside>
    </section>
    <section id="buy" className="buy-showcase">
      <div className="buy-heading-row">
        <h2>Scrap we buy<br/>and what we pay</h2>
        <a className="buy-rates-link" href="#rates">See all 78 rates <span aria-hidden="true">↗</span></a>
      </div>
      <div className="buy-products-grid">${featuredProducts.map((p, i) => html`
        <article className="buy-product-card" key=${p.name}>
          <span className=${"buy-product-image product-image-" + (i + 1)} role="img" aria-label=${p.alt}></span>
          <div className="buy-product-copy"><h3>${p.name}</h3>${p.note ? html`<p>${p.note}</p>` : null}</div>
          <div className="buy-product-price"><strong>${p.price}</strong><small>${p.unit}</small></div>
        </article>`)}</div>
      <div className="buy-bulk-banner">
        <div className="buy-bulk-icon" aria-hidden="true">▥</div>
        <div className="buy-bulk-copy">
          <h3>Have a big lot? Ask us for a bulk rate</h3>
          <p>Clearing out an office or factory? Send us a rough list or a few photos on WhatsApp. We give you one price for the whole lot, on any day of the week.</p>
        </div>
        <a className="buy-bulk-button" href=${wa("Hello Grecycle, I have a bulk scrap lot. Please share your best bulk rate.")}>Ask for a Bulk Rate <span aria-hidden="true">◉</span></a>
      </div>
      <p className="buy-categories">Selling one kind of scrap? See our pages for <a href="#rates">metal scrap</a>, <a href="#rates">old ACs and appliances</a>, <a href="#rates">e-waste</a>, <a href="#rates">office scrap</a>, <a href="#rates">raddi</a>, <a href="#rates">old furniture</a> and <a href="#contact">industrial and bulk scrap</a>.</p>
    </section>
    <${Rates} />
    <section id="how" className="how-section">
  <h2>How It Works</h2>
  <div className="how-layout">
    <div className="how-steps">
      ${["Contact Grecycle","Share Scrap Details","Schedule Free Pickup","Transparent Weighing","Get Paid"].map((s, i) => html`
        <article className="how-step" key=${s}>
          <span className="how-step-number">0${i + 1}</span>
          <h3>${s}</h3>
        </article>`)}
    </div>
    <div className="how-visual">
      <img src="How%20It%20Works_%20Scrap%20Recycling%20Guide.png" alt="How the Grecycle scrap collection process works: contact us, share scrap details, schedule pickup and get paid" loading="lazy" />
    </div>
  </div>
</section>
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="about-copy about-reveal">
        <span className="about-eyebrow"><i aria-hidden="true"></i> ABOUT GRE CYCLE</span>
        <h2 id="about-title">Your Trusted Scrap Recycling Partner</h2>
        <p>At Grecycle, we believe that scrap is not waste — it's an opportunity to create a cleaner and more sustainable future.</p>
        <p>We are a trusted scrap collection and recycling service helping households, offices, commercial spaces and industries sell their unwanted scrap conveniently.</p>
        <p>From old ACs, refrigerators and computers to iron, aluminium, copper, paper, cardboard and other recyclable materials, we make scrap selling simple, transparent and rewarding.</p>
        <p>Our team focuses on convenient doorstep pickup, transparent weighing and fair pricing, ensuring a smooth experience from collection to payment.</p>
        <div className="about-highlights" aria-label="Grecycle service highlights">
          <div className="about-highlight" key="0"><span aria-hidden="true">✓</span>78+ Types of Scrap Accepted</div>,<div className="about-highlight" key="1"><span aria-hidden="true">✓</span>Free Doorstep Scrap Pickup</div>,<div className="about-highlight" key="2"><span aria-hidden="true">✓</span>Transparent Weighing</div>,<div className="about-highlight" key="3"><span aria-hidden="true">✓</span>Fair and Competitive Scrap Rates</div>,<div className="about-highlight" key="4"><span aria-hidden="true">✓</span>Fast Cash or UPI Payments</div>,<div className="about-highlight" key="5"><span aria-hidden="true">✓</span>Residential, Commercial and Industrial Collection</div>
        </div>
        <div className="about-actions">
          <a className="about-primary" href="#how">Know More About Us <span aria-hidden="true">↗</span></a>
          <a className="about-secondary" href="#contact">Contact Our Team</a>
        </div>
      </div>
      <div className="about-image-wrap about-reveal">
        <img className="about-image" src="Group.png" alt="Scrap recycling team collecting and sorting recyclable metal at the Grecycle scrap center" loading="lazy" />
        <span className="about-image-accent" aria-hidden="true"></span>
      </div>
    </section>
    <section id="customer-reviews" className="customer-reviews" aria-labelledby="reviews-title">
      <div className="reviews-inner">
        <div className="reviews-heading-row">
          <h2 id="reviews-title">What our customers say</h2>
          <div className="google-rating-card" aria-label="Google rating summary">
            <span className="google-g" aria-hidden="true">G</span>
            <span className="google-rating-copy"><strong>4.9 <span className="review-stars">★★★★★</span></strong><small>Read our customer reviews on Google</small></span>
          </div>
        </div>
        <div className="reviews-layout">
          <article className="review-card review-featured review-reveal">
            <div className="review-quote-mark" aria-hidden="true">❞</div>
            <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <p>The staff was extremely professional and polite. They arrived on time for scrap pickup and offered a fair price. The entire process was smooth, transparent and hassle-free.</p>
            <div className="featured-google-mark" aria-label="Google">
              <span className="google-g">G</span><span>Google</span>
            </div>
            <div className="review-customer"><span className="review-avatar">A</span><strong>Adarsh Sharma</strong></div>
          </article>
          <div className="review-small-grid">
            <article className="review-card review-small review-reveal">
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p>Excellent scrap collection service. The team arrived on time, handled everything professionally and offered a reasonable price.</p>
              <div className="review-customer"><span className="review-avatar avatar-blue">A</span><strong>Anil Kumar</strong></div>
            </article>
            <article className="review-card review-small review-reveal">
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p>Very good experience with Grecycle Scrap Center. Quick response, smooth pickup and cooperative staff.</p>
              <div className="review-customer"><span className="review-avatar avatar-peach">A</span><strong>Aftab</strong></div>
            </article>
            <article className="review-card review-small review-reveal">
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p>Best scrap collection service. Their team is punctual, professional and provides transparent scrap rates.</p>
              <div className="review-customer"><span className="review-avatar avatar-lilac">S</span><strong>Sachin</strong></div>
            </article>
            <article className="review-card review-small review-reveal">
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p>Really impressed with their service. The staff was polite, the pickup was convenient and everything was handled properly.</p>
              <div className="review-customer"><span className="review-avatar avatar-yellow">R</span><strong>Riya</strong></div>
            </article>
            <article className="review-card review-small review-reveal">
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p>Great experience! Fast scrap pickup, honest pricing and excellent customer support. Highly recommended.</p>
              <div className="review-customer"><span className="review-avatar avatar-mint">N</span><strong>Nikhil</strong></div>
            </article>
          </div>
        </div>
        <p className="reviews-disclaimer">Sample testimonials for layout preview. These are not represented as verified Google reviews.</p>
        <div className="reviews-cta-wrap">
          <a className="reviews-google-button" href="https://www.google.com/searchviewer/10?client=mobilesearchapp&sca_esv=5fcf527d5f7aa293&bih=879&biw=428&channel=iss&cs=0&hl=en_GB&rlz=1MDAPLA_en-GBIN938IN938&udm=local&v=450.3.1031991735&output=search&svid=CCYSESoPCg0vZy8xMWxmZnliY3YxGAo&sa=X&ved=2ahUKEwj0yLufzdWYAxVzcGwGHQoUJ9UQ1t4PegQIHRAg#sv=CAESzQEKuQEStgEKd0FERGJXZVlTRENQbE03N1ZSQW5jay1CeWUyUzJUUGhuajF2ZVFrejAya1MtRVNKLUZjTDUxYld2VkRGcTJ1M1daUDFFT3lCMXJuSFFGWlMxWktrb0pPTW9yYUlOelNrTjBIOFVoQzQyWkN5Zk5NR3lIU2xycnQwEhdsOGdpYV9EZ0hfMlBzZU1QektHSThRZxoiQUhOMEU3RVFPSktPd1hiYTBwUE40ZkRWWENWLS1ZS09hdxIEODA1MRoBMyoAMAA4AUAAGAAg1qep5wVKAhAB" target="_blank" rel="noopener noreferrer">
            <span className="google-g" aria-hidden="true">G</span><strong>Rate Us on Google</strong><span className="reviews-external" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
    <section id="areas"><h2>Service Areas</h2><p>${areas}</p></section>
    <section id="industrial-collection" className="industrial-section" aria-labelledby="industrial-title">
      <div className="industrial-topline">
        <div className="industrial-heading">
          <span className="industrial-eyebrow"><i aria-hidden="true"></i> COMMERCIAL & INDUSTRIAL SCRAP COLLECTION</span>
          <h2 id="industrial-title">Clearing out an<br className="industrial-desktop-break"/> office or factory?</h2>
          <span className="industrial-heading-leaf" aria-hidden="true"></span>
        </div>
        <p className="industrial-intro">Call us with a rough list of what you have. We'll help you clear out unwanted equipment, machinery and scrap with a smooth and hassle-free collection process.</p>
        <span className="industrial-recycle-mark" aria-hidden="true">♻</span>
      </div>
      <div className="industrial-showcase">
        <div className="industrial-card-column industrial-left">
          <article className="industrial-card" style=${{ "--card-delay": "0s" }}>
            <span className="industrial-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><rect x="7" y="9" width="34" height="25" rx="3"/><path d="M18 40h12M24 34v6M13 15h22"/></svg></span>
            <h3>Office Clear-outs</h3>
            <p>We collect old computers, office furniture, cables, electronics and unwanted equipment in one convenient pickup.</p>
            <a href=${wa("Hello Grecycle, I need an office scrap clear-out. Please arrange a pickup.")} aria-label="Enquire about office clear-outs">↗</a>
          </article>
          <article className="industrial-card" style=${{ "--card-delay": "1.1s" }}>
            <span className="industrial-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M6 41V20l11 6V15l12 7V8h13v33z"/><path d="M13 33h4m6 0h4m6 0h4M33 14h4"/></svg></span>
            <h3>Factories &amp; Workshops</h3>
            <p>We buy motors, machinery, industrial equipment and leftover metal from factories and workshops.</p>
            <a href=${wa("Hello Grecycle, I have factory or workshop scrap for collection.")} aria-label="Enquire about factory scrap">↗</a>
          </article>
        </div>
        <div className="industrial-scene" data-industrial-scene>
          <div className="industrial-scene-glow" aria-hidden="true"></div>
          <div className="industrial-scene-frame industrial-scene-frame-contain">
            <img src="https://raw.githubusercontent.com/grecyclescrapcenter-png/grecycle-scrap-center-1/main/Green%20Excavator%20Sorting%20Scrap%20Metal.png" alt="Green excavator sorting scrap metal at an industrial recycling yard" loading="lazy" decoding="async"/>
          </div>
          <span className="industrial-leaf industrial-leaf-one" aria-hidden="true"></span>
          <span className="industrial-leaf industrial-leaf-two" aria-hidden="true"></span>
          <span className="industrial-leaf industrial-leaf-three" aria-hidden="true"></span>
          <span className="industrial-orbit industrial-orbit-one" aria-hidden="true"></span>
          <span className="industrial-orbit industrial-orbit-two" aria-hidden="true"></span>
        </div>
        <div className="industrial-card-column industrial-right">
          <article className="industrial-card" style=${{ "--card-delay": ".55s" }}>
            <span className="industrial-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M8 25 19 14l8 8-11 11zM24 12l5-5 12 12-5 5M19 33l-5 5m17-18 8-8M7 41l9-9"/></svg></span>
            <h3>Dismantling Services</h3>
            <p>Our professional team helps dismantle racks, counters, machinery and large industrial equipment.</p>
            <a href=${wa("Hello Grecycle, I need help dismantling commercial or industrial equipment.")} aria-label="Enquire about dismantling services">↗</a>
          </article>
          <article className="industrial-card" style=${{ "--card-delay": "1.6s" }}>
            <span className="industrial-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M6 20h36v22H6zM10 20l4-10h20l4 10M13 27h22M18 34h12"/><path d="M10 42v-3m28 3v-3"/></svg></span>
            <h3>Shops &amp; Restaurants</h3>
            <p>We collect old shop counters, display racks, commercial kitchen equipment and unwanted fixtures.</p>
            <a href=${wa("Hello Grecycle, I have shop or restaurant equipment for scrap collection.")} aria-label="Enquire about shop and restaurant collection">↗</a>
          </article>
        </div>
      </div>
      <div className="industrial-bottom">
        <span>ONE VISIT. ONE CLEAR PLAN. A CLEANER SPACE.</span>
        <a href=${wa("Hello Grecycle, I want to arrange a commercial or industrial scrap collection. I can share an item list and photos.")}>Arrange a Bulk Collection <b aria-hidden="true">↗</b></a>
      </div>
    </section>
    <section id="faq"><h2>FAQ</h2>${faqs.map(([q, a]) => html`<details key=${q}><summary>${q}</summary><p>${a}</p></details>`)}</section>
    <section className="grecycle-cta" id="scrap-collection-cta" aria-labelledby="grecycle-cta-title">
      <div className="grecycle-cta-inner">
        <div className="grecycle-cta-vehicle" aria-label="Gre Cycle Scrap Center branded scrap collection truck illustration">
          <div className="grecycle-truck-3d" data-grecycle-truck aria-label="Animated three-dimensional Gre Cycle Scrap Center collection truck">
            <div className="grecycle-truck-3d-loading" aria-hidden="true">GRE CYCLE · SCRAP COLLECTION</div>
            <noscript>Gre Cycle Scrap Center collection vehicle.</noscript>
          </div>
          <span className="grecycle-cta-leaf grecycle-cta-leaf-one" aria-hidden="true">✦</span>
          <span className="grecycle-cta-leaf grecycle-cta-leaf-two" aria-hidden="true">✦</span>
        </div>
        <div className="grecycle-cta-copy">
          <span className="grecycle-cta-eyebrow"><i></i> QUICK • RELIABLE • RESPONSIBLE</span>
          <h2 id="grecycle-cta-title">Have Scrap to Sell?</h2>
          <p>From household scrap to commercial and industrial waste, we make scrap collection simple, quick and hassle-free.</p>
          <div className="grecycle-cta-actions">
            <a className="grecycle-cta-call" href="tel:+918855884582"><span>Call Us</span><b>+91 88558 84582</b><i aria-hidden="true">↗</i></a>
            <a className="grecycle-cta-whatsapp" href="https://wa.me/918855884582?text=Hello%20Gre%20Cycle%20Scrap%20Center%2C%20I%20would%20like%20to%20arrange%20a%20scrap%20collection." target="_blank" rel="noopener noreferrer"><span className="grecycle-wa-icon" aria-hidden="true">◉</span><span>WhatsApp Us</span><i aria-hidden="true">↗</i></a>
          </div>
          <small>Residential · Commercial · Industrial Collection</small>
        </div>
      </div>
    </section>
    <${Form} />
    <footer><h3>Grecycle Scrap Center</h3><p>Near Pawaneshwar Mandir, Pimpri Gaon, Pimpri Colony, Pune, Pimpri-Chinchwad, Maharashtra 411017</p><p>+91 8855884582 · grecyclescrapcenter@gmail.com</p>
      <iframe title="Map" loading="lazy" src="https://www.google.com/maps?q=Pawaneshwar+Mandir+Pimpri+Gaon+Pune&output=embed"></iframe></footer>
    <div className="float"><a className="btn lime" href=${"tel:" + PHONE}>Call</a><a className="btn" href=${wa("Hello Grecycle")}>WhatsApp</a></div></div>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);


/* Lightweight procedural Three.js truck: real 3D geometry, rotating wheels and loaded scrap. */
(function initGrecycleTruck3D(){
  const mount=()=>document.querySelector('[data-grecycle-truck]');
  const start=()=>{
    const host=mount();
    if(!host||host.dataset.ready==='1'||!window.THREE)return;
    host.dataset.ready='1';
    const T=window.THREE;
    const scene=new T.Scene();
    const camera=new T.PerspectiveCamera(33,1,.1,100);
    camera.position.set(5.8,4.0,10.8);
    camera.lookAt(0,.95,0);
    const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=T.PCFSoftShadowMap;
    renderer.outputEncoding=T.sRGBEncoding;
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.12;
    renderer.setClearColor(0x000000,0);
    renderer.domElement.setAttribute('aria-hidden','true');
    host.appendChild(renderer.domElement);
    const hemi=new T.HemisphereLight(0xf5fff1,0x496052,2.0);scene.add(hemi);
    const key=new T.DirectionalLight(0xffffff,3.0);key.position.set(-4,8,7);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-8;key.shadow.camera.right=8;key.shadow.camera.top=7;key.shadow.camera.bottom=-5;scene.add(key);
    const rim=new T.DirectionalLight(0xc8f45a,1.5);rim.position.set(3,4,-6);scene.add(rim);
    const fill=new T.PointLight(0xffffff,.7,20);fill.position.set(5,2,5);scene.add(fill);
    const mat=(color,rough=.55,metal=0)=>new T.MeshStandardMaterial({color,roughness:rough,metalness:metal});
    const white=mat(0xf3f6f1,.28,.16),darkGreen=mat(0x123f30,.34,.24),green=mat(0x26734c,.34,.2),lime=mat(0xc8f45a,.38,.08),rubber=mat(0x141a18,.88,.02),glass= new T.MeshPhysicalMaterial({color:0x8bb9b1,roughness:.12,metalness:.18,transparent:true,opacity:.82,clearcoat:1,clearcoatRoughness:.08}),steel=mat(0x89958f,.27,.82),aluminium=mat(0xb9c2bd,.24,.86),copper=mat(0xa96a3e,.3,.72),cardboard=mat(0x9c8057,.85,0);
    const truck=new T.Group();scene.add(truck);
    const box=(parent,w,h,d,x,y,z,m,bevel=0)=>{let g;if(bevel){g=new T.BoxGeometry(w,h,d,1,1,1);}else g=new T.BoxGeometry(w,h,d);const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;};
    const cyl=(parent,r1,r2,len,x,y,z,m,segments=32)=>{const o=new T.Mesh(new T.CylinderGeometry(r1,r2,len,segments),m);o.position.set(x,y,z);o.rotation.x=Math.PI/2;o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;};
    // chassis and reinforced underbody
    box(truck,6.5,.28,1.65,0,.75,0,darkGreen);
    box(truck,6.2,.12,1.82,0,.58,0,mat(0x34453d,.8,.3));
    for(let x=-2.5;x<2.8;x+=.75)box(truck,.12,.28,1.7,x,.53,0,steel);
    // cargo bed, tail gate and ribbed sides
    box(truck,3.75,1.42,1.9,-1.32,1.62,0,green);
    box(truck,3.55,.06,1.72,-1.32,.91,0,steel);
    box(truck,3.82,.12,1.98,-1.32,2.35,0,darkGreen);
    for(let x=-3.12;x<.55;x+=.28){box(truck,.045,1.15,.035,x,1.62,.974,mat(0x5d9873,.5,.2));box(truck,.045,1.15,.035,x,1.62,-.974,mat(0x5d9873,.5,.2));}
    for(let z of [-.98,.98]){box(truck,3.8,.08,.06,-1.32,1.06,z,steel);box(truck,3.8,.08,.06,-1.32,2.18,z,steel);}
    // cabin: sculpted commercial cab and nose
    box(truck,1.9,1.65,1.88,2.12,1.78,0,white);
    const bonnet=box(truck,.72,.65,1.84,3.35,1.34,0,white);bonnet.rotation.z=-.06;
    // windshield + side windows
    const windshield=box(truck,.035,.92,1.54,2.96,2.08,.02,glass);windshield.rotation.z=-.18;
    box(truck,1.15,.84,.035,2.05,2.12,.955,glass);
    box(truck,1.15,.84,.035,2.05,2.12,-.955,glass);
    box(truck,.06,.9,.05,2.62,2.08,.98,darkGreen);
    box(truck,.06,.9,.05,2.62,2.08,-.98,darkGreen);
    // door panels, steps, bumpers and mirrors
    box(truck,1.22,.08,.045,2.08,1.42,.974,green);
    box(truck,.7,.12,.16,2.35,.86,1.02,darkGreen);
    box(truck,.12,.12,.12,2.65,2.4,1.12,darkGreen);
    const mirror=box(truck,.12,.32,.13,2.8,2.0,1.18,darkGreen);mirror.rotation.z=-.22;
    box(truck,.23,.12,.13,2.82,1.84,1.18,white);
    box(truck,.18,.12,.14,2.82,1.84,-1.18,white);
    box(truck,.18,.2,.12,3.82,1.2,.72,lime);
    box(truck,.18,.2,.12,3.82,1.2,-.72,lime);
    box(truck,.28,.14,.12,3.84,1.02,.72,mat(0xfff2cf,.2,.1));
    box(truck,.28,.14,.12,3.84,1.02,-.72,mat(0xfff2cf,.2,.1));
    box(truck,.2,.18,1.95,3.95,.86,0,steel);
    // branding plate and recycling mark using crisp canvas texture
    const brandCanvas=document.createElement('canvas');brandCanvas.width=1024;brandCanvas.height=300;
    const ctx=brandCanvas.getContext('2d');ctx.fillStyle='#f4f8ef';ctx.fillRect(0,0,1024,300);ctx.fillStyle='#123f30';ctx.font='900 92px Arial';ctx.fillText('GRE CYCLE',35,125);ctx.font='800 60px Arial';ctx.fillText('SCRAP CENTER',38,205);ctx.fillStyle='#c8f45a';ctx.fillRect(0,235,1024,65);ctx.fillStyle='#123f30';ctx.font='700 35px Arial';ctx.fillText('WE COLLECT  •  WE RECYCLE  •  WE REUSE',38,280);
    const brandTex=new T.CanvasTexture(brandCanvas);brandTex.encoding=T.sRGBEncoding;
    const brandMat=new T.MeshBasicMaterial({map:brandTex});
    const brand=new T.Mesh(new T.PlaneGeometry(1.52,.46),brandMat);brand.position.set(-1.28,1.67,.991);truck.add(brand);
    const doorBrand=new T.Mesh(new T.PlaneGeometry(.88,.28),brandMat);doorBrand.position.set(2.05,1.72,.978);truck.add(doorBrand);
    // physically varied, irregular industrial scrap heap, safely within cargo walls
    const scrapGroup=new T.Group();scrapGroup.position.set(-1.35,2.4,0);truck.add(scrapGroup);
    for(let i=0;i<30;i++){
      const x=(Math.random()-.5)*3.25,y=(Math.random()-.5)*.52,z=(Math.random()-.5)*1.42;
      const m=[steel,aluminium,copper,cardboard][i%4];
      const length=.28+Math.random()*.72,thick=.045+Math.random()*.11;
      const piece=box(scrapGroup,length,thick,.12+Math.random()*.22,x,y,z,m);
      piece.rotation.set(Math.random()*.7,Math.random()*Math.PI,Math.random()*1.1);
    }
    for(let i=0;i<7;i++){const pipe=cyl(scrapGroup,.07,.07,.95+Math.random()*.65,-1.2+Math.random()*2,.12+Math.random()*.2,-.5+Math.random(),steel,20);pipe.rotation.y=Math.PI/2+(Math.random()-.5)*.28;pipe.rotation.z=(Math.random()-.5)*.18;}
    for(let i=0;i<4;i++){const rod=cyl(scrapGroup,.035,.035,1.15,-1.2+Math.random()*2,.25+Math.random()*.2,-.5+Math.random(),copper,16);rod.rotation.z=Math.PI/2+(Math.random()-.5)*.15;}
    // tyres with sidewalls, metallic rims, hub caps, lug nuts and individual tread blocks
    const wheels=[];
    function makeWheel(x,z){
      const wheel=new T.Group();wheel.position.set(x,.63,z);truck.add(wheel);
      const tyre=new T.Mesh(new T.TorusGeometry(.47,.16,16,48),rubber);tyre.castShadow=true;tyre.receiveShadow=true;wheel.add(tyre);
      const inner=new T.Mesh(new T.TorusGeometry(.315,.045,10,40),steel);inner.position.z=.105;wheel.add(inner);
      const hub=new T.Mesh(new T.CylinderGeometry(.27,.27,.14,32),mat(0x68766e,.24,.8));hub.rotation.x=Math.PI/2;hub.position.z=.12;wheel.add(hub);
      const cap=new T.Mesh(new T.CylinderGeometry(.11,.11,.16,24),aluminium);cap.rotation.x=Math.PI/2;cap.position.z=.205;wheel.add(cap);
      for(let n=0;n<10;n++){const a=n*Math.PI/5;const spoke=box(wheel,.045,.38,.045,Math.cos(a)*.17,Math.sin(a)*.17,.21,aluminium);spoke.rotation.z=a;}
      for(let n=0;n<8;n++){const a=n*Math.PI/4;const lug=new T.Mesh(new T.SphereGeometry(.025,8,8),darkGreen);lug.position.set(Math.cos(a)*.235,Math.sin(a)*.235,.22);wheel.add(lug);}
      for(let n=0;n<28;n++){const a=n*Math.PI*2/28;const tread=box(wheel,.105,.12,.29,Math.cos(a)*.57,Math.sin(a)*.57,0,rubber);tread.rotation.z=a;}
      wheels.push(wheel);
    }
    makeWheel(-2.35,.94);makeWheel(2.48,.96);makeWheel(-2.35,-.94);makeWheel(2.48,-.96);
    // ground shadow plane
    const ground=new T.Mesh(new T.PlaneGeometry(12,5),new T.ShadowMaterial({opacity:.19}));ground.rotation.x=-Math.PI/2;ground.position.y=.03;ground.receiveShadow=true;scene.add(ground);
    // subtle floating green motes
    const motes=[];
    for(let i=0;i<9;i++){const mote=new T.Mesh(new T.SphereGeometry(.025+Math.random()*.025,8,8),lime);mote.position.set(-3.7+Math.random()*7,1+Math.random()*2.4,-.8+Math.random()*1.6);scene.add(mote);motes.push(mote);}
    const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
    const ro=new ResizeObserver(resize);ro.observe(host);resize();
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock=new T.Clock();let raf=0;
    function animate(){
      raf=requestAnimationFrame(animate);
      const t=clock.getElapsedTime();
      if(!reduced){
        truck.position.x=Math.sin(t*.42)*.10;
        truck.position.y=.035+Math.sin(t*2.2)*.025;
        truck.rotation.z=Math.sin(t*1.1)*.006;
        wheels.forEach(w=>w.rotation.z-=.018);
        scrapGroup.rotation.z=Math.sin(t*2.1)*.012;
        scrapGroup.position.y=2.4+Math.sin(t*2.1)*.018;
        motes.forEach((m,i)=>{m.position.y+=Math.sin(t*.9+i)*.0008;m.position.x+=Math.sin(t*.7+i)*.0005;});
      }
      renderer.render(scene,camera);
    }
    if(reduced){renderer.render(scene,camera);}else{animate();}
    document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);}else if(!reduced){animate();}});
    host.dataset.renderer='ready';
  };
  const load=()=>{
    if(window.THREE){start();return;}
    const script=document.createElement('script');
    script.src='https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js';
    script.async=true;script.onload=start;script.onerror=()=>{const host=mount();if(host)host.dataset.renderer='unavailable';};
    document.head.appendChild(script);
  };
  const wait=()=>{if(mount()){load();}else requestAnimationFrame(wait);};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(wait));else requestAnimationFrame(wait);
})();
