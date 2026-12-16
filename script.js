const html = htm.bind(React.createElement);
const { useState } = React;
const PHONE = "+918855884582";
const wa = (m) => "https://wa.me/918855884582?text=" + encodeURIComponent(m);
const rates = [["Tyre",5],["Newspaper",13],["Carton",8],["Mixed Plastic",10],["Books",12],["Iron",26],["Tin",15],["Aluminium",170],["Steel",45],["Brass",500],["Copper",800],["AC 1 Ton",2500,1],["AC 1.5 Ton",3000,1],["AC 2 Ton",4000,1],["Single Door Refrigerator",500,1],["Double Door Refrigerator",800,1]];
const items = ["Iron","Aluminium","Copper","Brass","Steel","Newspaper","Books","Cardboard","Plastic","E-Waste","Computers","Batteries","AC","Refrigerators","Wire and Cable"];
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
  return html`<div>
    <header><b>Grecycle</b>${["about","rates","areas","contact"].map(id => html`<a key=${id} href=${"#" + id}>${{about:"About Us",rates:"Rates",areas:"Areas",contact:"Contact Us"}[id]}</a>`)}</header>
    <section className="hero" aria-label="Grecycle Scrap Center introduction">
      <div className="hero-copy">
        <div className="hero-eyebrow"><span className="status-dot"></span> FREE DOORSTEP SCRAP PICKUP</div>
        <h1>Your trusted scrap dealer for all of Pune and PCMC</h1>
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
    <section id="buy"><h2>What We Buy</h2><div className="grid">${items.map(i => html`<div className="card" key=${i}><h3>${i}</h3><a href=${wa("I want to sell " + i + " scrap.")}>WhatsApp enquiry</a></div>`)}</div></section>
    <${Rates} />
    <section id="how"><h2>How It Works</h2><div className="grid">${["Contact Grecycle","Share Scrap Details","Schedule Free Pickup","Transparent Weighing","Get Paid"].map((s, i) => html`<div className="card" key=${s}><p className="price">0${i + 1}</p>${s}</div>`)}</div></section>
    <section id="about"><h2>About Grecycle</h2><p>Grecycle Scrap Center buys recyclable material from homes, offices and industry, with free doorstep pickup and weighing you can watch.</p></section>
    <section id="areas"><h2>Service Areas</h2><p>${areas}</p></section>
    <section><h2>FAQ</h2>${faqs.map(([q, a]) => html`<details key=${q}><summary>${q}</summary><p>${a}</p></details>`)}</section>
    <${Form} />
    <footer><h3>Grecycle Scrap Center</h3><p>Near Pawaneshwar Mandir, Pimpri Gaon, Pimpri Colony, Pune, Pimpri-Chinchwad, Maharashtra 411017</p><p>+91 8855884582 · grecyclescrapcenter@gmail.com</p>
      <iframe title="Map" loading="lazy" src="https://www.google.com/maps?q=Pawaneshwar+Mandir+Pimpri+Gaon+Pune&output=embed"></iframe></footer>
    <div className="float"><a className="btn lime" href=${"tel:" + PHONE}>Call</a><a className="btn" href=${wa("Hello Grecycle")}>WhatsApp</a></div></div>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
