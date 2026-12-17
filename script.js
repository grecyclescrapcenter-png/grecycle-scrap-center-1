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
const faqs = [
  ["What types of scrap do you collect?","We collect a wide range of recyclable scrap, including iron and other metals, copper, aluminium, brass, steel, newspapers, books, cardboard, plastic, e-waste, computers, batteries, wires and cables, air conditioners and refrigerators. If you have an item that is not listed, contact our team to check whether we can collect it."],
  ["How do you make payments?","After our team checks and weighs your scrap, payment is made promptly. You can receive payment through UPI or cash, whichever is convenient. The value is calculated according to the material, quality, quantity and applicable market rate."],
  ["Do you accept bulk scrap or business pickups?","Yes. We handle bulk scrap collections for offices, factories, shops, warehouses and other commercial or industrial premises. Share your item list, approximate quantity and location with us so our team can coordinate the pickup."],
  ["Is there any charge for doorstep pickup?","There is no separate doorstep-pickup charge for confirmed collections in our service areas. Share your location and the scrap details with us so we can confirm availability before scheduling your visit."],
  ["Are your scrap rates negotiable?","Our rates are based on the material type, quality, quantity and prevailing market prices. We aim to offer fair and transparent rates. Special rates may be considered for large or recurring bulk quantities; the final rate is confirmed before collection."],
  ["What services does Grecycle Scrap Center provide?","Grecycle Scrap Center provides doorstep scrap collection and recycling services for households, shops, offices and businesses. We collect recyclable metal, paper, cardboard, plastic, e-waste, batteries and selected old appliances. We also coordinate bulk and commercial or industrial scrap pickups."],
  ["Can businesses or apartments partner with Grecycle Scrap Center?","Absolutely. Businesses, offices, factories, housing societies and apartment communities can contact us to discuss scheduled or recurring scrap collection. We can coordinate collection based on the type and quantity of scrap and your location."],
  ["How can I book a pickup?","Booking is simple. Call or WhatsApp Grecycle Scrap Center at +91 88558 84582, or use the contact options on this website. Share your name, location and the scrap items or approximate quantity. Our team will get in touch to confirm pickup availability and timing."],
  ["Who is the best online kabadiwala in Delhi?","Grecycle Scrap Center is based in the Pimpri-Chinchwad and Pune service region, not Delhi. For doorstep scrap collection in our listed service areas, contact our team at +91 88558 84582. We will be happy to help arrange a convenient pickup."]
];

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

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(-1);
  return html`<section id="faq" aria-labelledby="faq-title">
    <div className="faq-inner">
      <div className="faq-heading">
        <span className="faq-eyebrow">GRE CYCLE SCRAP CENTER</span>
        <h2 id="faq-title">Frequently Asked Questions</h2>
        <p>Everything you need to know about our scrap collection service.</p>
      </div>
      <div className="faq-list">
        ${faqs.map(([question, answer], index) => html`
          <article className="faq-item" key=${question}>
            <h3 className="faq-question-heading">
              <button
                className="faq-question"
                type="button"
                aria-expanded=${openIndex === index}
                aria-controls=${"faq-answer-" + index}
                onClick=${() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span>${question}</span>
                <span className="faq-toggle-icon" aria-hidden="true">${openIndex === index ? "−" : "+"}</span>
              </button>
            </h3>
            <div
              className="faq-answer-wrap"
              id=${"faq-answer-" + index}
              aria-hidden=${openIndex !== index}
              style=${{"gridTemplateRows": openIndex === index ? "1fr" : "0fr"}}
            >
              <div className="faq-answer-clip">
                <p>${answer}</p>
              </div>
            </div>
          </article>
        `)}
      </div>
      <p className="faq-service-note">Current service areas: Pimpri Gaon, Pimpri Colony, Chinchwad, Bhosari, Akurdi, Nigdi, Rahatani, Pimple Saudagar, Wakad, Thergaon, Kalewadi, Pimple Gurav, Pimple Nilakh, Bhosari MIDC, Moshi, Chikhali, Ravet, Punawale, Tathawade, Aundh, Baner and Hinjewadi.</p>
    </div>
  </section>`;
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
    <${FAQSection} />
    <section className="grecycle-cta" id="scrap-collection-cta" aria-labelledby="grecycle-cta-title">
      <div className="grecycle-nature-layer" aria-hidden="true">
        <div className="grecycle-plant grecycle-plant-left">
          <i className="grecycle-plant-stem stem-a"></i><i className="grecycle-plant-stem stem-b"></i><i className="grecycle-plant-stem stem-c"></i>
          <b className="plant-leaf leaf-a"></b><b className="plant-leaf leaf-b"></b><b className="plant-leaf leaf-c"></b><b className="plant-leaf leaf-d"></b><b className="plant-leaf leaf-e"></b><b className="plant-leaf leaf-f"></b><b className="plant-leaf leaf-g"></b><b className="plant-leaf leaf-h"></b><b className="plant-leaf leaf-i"></b>
        </div>
        <div className="grecycle-plant grecycle-plant-right">
          <i className="grecycle-plant-stem stem-a"></i><i className="grecycle-plant-stem stem-b"></i><i className="grecycle-plant-stem stem-c"></i>
          <b className="plant-leaf leaf-a"></b><b className="plant-leaf leaf-b"></b><b className="plant-leaf leaf-c"></b><b className="plant-leaf leaf-d"></b><b className="plant-leaf leaf-e"></b><b className="plant-leaf leaf-f"></b><b className="plant-leaf leaf-g"></b><b className="plant-leaf leaf-h"></b><b className="plant-leaf leaf-i"></b>
        </div>
        <span className="grecycle-falling-leaf fall-1"></span><span className="grecycle-falling-leaf fall-2"></span><span className="grecycle-falling-leaf fall-3"></span><span className="grecycle-falling-leaf fall-4"></span><span className="grecycle-falling-leaf fall-5"></span><span className="grecycle-falling-leaf fall-6"></span><span className="grecycle-falling-leaf fall-7"></span><span className="grecycle-falling-leaf fall-8"></span><span className="grecycle-falling-leaf fall-9"></span><span className="grecycle-falling-leaf fall-10"></span><span className="grecycle-falling-leaf fall-11"></span><span className="grecycle-falling-leaf fall-12"></span>
      </div>
      <div className="grecycle-cta-shell">
        <div className="grecycle-cta-main">
          <div className="grecycle-cta-copy">
            <span className="grecycle-cta-eyebrow"><i></i> QUICK • RELIABLE • RESPONSIBLE</span>
            <h2 id="grecycle-cta-title">Have Scrap to Sell? <em>Turn Your Scrap Into Value!</em></h2>
            <p>From everyday household scrap to large-scale commercial and industrial waste, Gre Cycle makes recycling easier than ever. We offer hassle-free scrap collection, reliable service and responsible recycling solutions to help you keep your surroundings clean while getting value from your unwanted materials.</p>
            <div className="grecycle-cta-trust">
              <span><b aria-hidden="true">✓</b> Quick &amp; Convenient Collection</span>
              <span><b aria-hidden="true">✓</b> Professional Scrap Handling</span>
              <span><b aria-hidden="true">✓</b> Responsible Recycling</span>
              <span><b aria-hidden="true">✓</b> Customer-Friendly Service</span>
            </div>
            <div className="grecycle-cta-actions">
              <a className="grecycle-cta-call" href="tel:+918855884582">
                <span className="grecycle-cta-button-icon" aria-hidden="true">☎</span>
                <span className="grecycle-cta-button-copy"><strong>Call Us</strong><small>+91 88558 84582</small></span>
                <i aria-hidden="true">↗</i>
              </a>
              <a className="grecycle-cta-whatsapp" href="https://wa.me/918855884582?text=Hello%20Gre%20Cycle%20Scrap%20Center%2C%20I%20would%20like%20to%20arrange%20a%20scrap%20collection" target="_blank" rel="noopener noreferrer">
                <span className="grecycle-cta-button-icon" aria-hidden="true">◉</span>
                <span className="grecycle-cta-button-copy"><strong>WhatsApp Us</strong><small>Chat with our team</small></span>
                <i aria-hidden="true">↗</i>
              </a>
            </div>
          </div>
          <div className="grecycle-cta-visual" aria-label="Gre Cycle eco scrap recycling truck illustration">
            <div className="grecycle-cta-orbit grecycle-cta-orbit-one"></div>
            <div className="grecycle-cta-orbit grecycle-cta-orbit-two"></div>
            <span className="grecycle-cta-float-icon grecycle-cta-float-one" aria-hidden="true">♻</span>
            <span className="grecycle-cta-float-icon grecycle-cta-float-two" aria-hidden="true">✦</span>
            <span className="grecycle-cta-float-icon grecycle-cta-float-three" aria-hidden="true">♻</span>
            <span className="grecycle-cta-float-icon grecycle-cta-float-four" aria-hidden="true">✧</span>
            <div className="grecycle-cta-visual-glow"></div>
            <img className="grecycle-truck-image" src="https://raw.githubusercontent.com/grecyclescrapcenter-png/grecycle-scrap-center-1/main/Eco%20Scrap%20Recycling%20Truck.png" alt="Gre Cycle eco scrap recycling truck" loading="lazy" decoding="async" />
            <div className="grecycle-cta-visual-caption"><span>♻</span><div><strong>Recycle Today</strong><small>Build a cleaner tomorrow</small></div></div>
          </div>
        </div>
        <div className="grecycle-cta-services">
          <article className="grecycle-cta-service-card">
            <span className="grecycle-cta-service-icon" aria-hidden="true">⌂</span>
            <div><small>01 / HOME &amp; COMMUNITY</small><h3>RESIDENTIAL SCRAP</h3><p>Easy collection of household scrap, old appliances, metal and other recyclable materials.</p></div>
            <span className="grecycle-cta-card-arrow" aria-hidden="true">↗</span>
          </article>
          <article className="grecycle-cta-service-card">
            <span className="grecycle-cta-service-icon" aria-hidden="true">▦</span>
            <div><small>02 / WORKPLACES</small><h3>COMMERCIAL SCRAP</h3><p>Reliable scrap collection solutions for offices, shops, warehouses and commercial spaces.</p></div>
            <span className="grecycle-cta-card-arrow" aria-hidden="true">↗</span>
          </article>
          <article className="grecycle-cta-service-card">
            <span className="grecycle-cta-service-icon" aria-hidden="true">⚙</span>
            <div><small>03 / INDUSTRY</small><h3>INDUSTRIAL SCRAP</h3><p>Efficient handling and collection of industrial metal scrap and bulk recyclable waste.</p></div>
            <span className="grecycle-cta-card-arrow" aria-hidden="true">↗</span>
          </article>
        </div>
        <div className="grecycle-cta-bottom-line"><span>LESS WASTE. MORE VALUE.</span><span>♻ RESPONSIBLE RECYCLING STARTS HERE</span></div>
      </div>
    </section>
    <${Form} />
    <footer><h3>Grecycle Scrap Center</h3><p>Near Pawaneshwar Mandir, Pimpri Gaon, Pimpri Colony, Pune, Pimpri-Chinchwad, Maharashtra 411017</p><p>+91 8855884582 · grecyclescrapcenter@gmail.com</p>
      <iframe title="Map" loading="lazy" src="https://www.google.com/maps?q=Pawaneshwar+Mandir+Pimpri+Gaon+Pune&output=embed"></iframe></footer>
    <div className="float"><a className="btn lime" href=${"tel:" + PHONE}>Call</a><a className="btn" href=${wa("Hello Grecycle")}>WhatsApp</a></div></div>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
