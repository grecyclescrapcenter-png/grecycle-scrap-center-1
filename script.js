const html = htm.bind(React.createElement);
const { useState, useEffect } = React;
const PHONE = "+918855884582";
const wa = (m) => "https://wa.me/918855884582?text=" + encodeURIComponent(m);
function changeSiteLanguage(event){
  const language=event.currentTarget.dataset.language;
  if (!window.google?.translate?.TranslateElement && !document.querySelector('script[data-grecycle-translate]')) {
    const translateScript = document.createElement("script");
    translateScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    translateScript.async = true;
    translateScript.dataset.grecycleTranslate = "true";
    document.head.appendChild(translateScript);
  }
  const switcher=event.currentTarget.closest(".site-language-switch");
  if(switcher){
    switcher.querySelectorAll(".language-option").forEach(button=>{
      const active=button.dataset.language===language;
      button.classList.toggle("is-active",active);
      button.setAttribute("aria-pressed",String(active));
    });
    switcher.querySelector(".language-toggle").classList.toggle("is-hindi",language==="hi");
  }
  const applyLanguage=()=>{
    const combo=document.querySelector("#google_translate_element select.goog-te-combo");
    if(!combo)return false;
    combo.value=language==="en"?"":language;
    combo.dispatchEvent(new Event("change",{bubbles:true}));
    return true;
  };
  let attempts=0;
  const timer=setInterval(()=>{attempts++;if(applyLanguage()||attempts>=25)clearInterval(timer);},250);
}

const rates = [
  {
    "name": "Cloth",
    "category": "Paper & Household",
    "price": "₹3",
    "unit": "per kg",
    "icon": "cloth"
  },
  {
    "name": "Newspaper",
    "category": "Paper & Household",
    "price": "₹14",
    "unit": "per kg",
    "icon": "newspaper"
  },
  {
    "name": "Office Paper",
    "category": "Paper & Household",
    "price": "₹12",
    "unit": "per kg",
    "icon": "paper"
  },
  {
    "name": "Books",
    "category": "Paper & Household",
    "price": "₹12",
    "unit": "per kg",
    "icon": "book"
  },
  {
    "name": "Cardboard",
    "category": "Paper & Household",
    "price": "₹10",
    "unit": "per kg",
    "icon": "cardboard"
  },
  {
    "name": "Iron",
    "category": "Metal Scrap",
    "price": "₹26–30",
    "unit": "per kg",
    "icon": "iron"
  },
  {
    "name": "Plastic",
    "category": "Metal Scrap",
    "price": "₹10",
    "unit": "per kg",
    "icon": "plastic"
  },
  {
    "name": "Glass",
    "category": "Metal Scrap",
    "price": "₹2",
    "unit": "per kg",
    "icon": "glass"
  },
  {
    "name": "Steel",
    "category": "Metal Scrap",
    "price": "₹45",
    "unit": "per kg",
    "icon": "steel"
  },
  {
    "name": "Aluminium",
    "category": "Metal Scrap",
    "price": "₹140",
    "unit": "per kg",
    "icon": "aluminium"
  },
  {
    "name": "Brass",
    "category": "Metal Scrap",
    "price": "₹500",
    "unit": "per kg",
    "icon": "brass"
  },
  {
    "name": "Copper",
    "category": "Metal Scrap",
    "price": "₹800",
    "unit": "per kg",
    "icon": "copper"
  },
  {
    "name": "Window / Split AC (2 Ton)",
    "category": "Air Conditioners",
    "price": "₹7,000",
    "unit": "per piece",
    "icon": "ac"
  },
  {
    "name": "Window / Split AC (1.5 Ton)",
    "category": "Air Conditioners",
    "price": "₹5,000",
    "unit": "per piece",
    "icon": "ac"
  },
  {
    "name": "Inverter Window / Split AC (1.5 Ton)",
    "category": "Air Conditioners",
    "price": "₹4,000",
    "unit": "per piece",
    "icon": "ac"
  },
  {
    "name": "Window / Split AC Indoor + Outdoor (1 Ton)",
    "category": "Air Conditioners",
    "price": "₹3,000",
    "unit": "per piece",
    "icon": "ac"
  },
  {
    "name": "Inverter Window / Split AC (1 Ton)",
    "category": "Air Conditioners",
    "price": "₹2,800",
    "unit": "per piece",
    "icon": "ac"
  },
  {
    "name": "Side-by-Side Fridge",
    "category": "Refrigerators",
    "price": "₹2,000",
    "unit": "per piece",
    "icon": "fridge"
  },
  {
    "name": "Single Door Fridge",
    "category": "Refrigerators",
    "price": "₹500–700",
    "unit": "per piece",
    "icon": "fridge"
  },
  {
    "name": "Double Door Fridge",
    "category": "Refrigerators",
    "price": "₹800–1,000",
    "unit": "per piece",
    "icon": "fridge"
  },
  {
    "name": "Fully Automatic Washing Machine (Top Load)",
    "category": "Washing Machines & Kitchen Appliances",
    "price": "₹500",
    "unit": "per piece",
    "icon": "washer"
  },
  {
    "name": "Fully Automatic Washing Machine (Front Load)",
    "category": "Washing Machines & Kitchen Appliances",
    "price": "₹600",
    "unit": "per piece",
    "icon": "washer"
  },
  {
    "name": "Microwave",
    "category": "Washing Machines & Kitchen Appliances",
    "price": "₹150–250",
    "unit": "per piece",
    "icon": "microwave"
  },
  {
    "name": "Metal Appliances Medium (Motor / Ceiling Fan)",
    "category": "Metal & Plastic Appliances",
    "price": "₹35",
    "unit": "per kg",
    "icon": "fan"
  },
  {
    "name": "Plastic Appliances (Plastic Cooler, Vacuum Cleaner, Mixer, Induction Cooktop)",
    "category": "Metal & Plastic Appliances",
    "price": "₹15",
    "unit": "per kg",
    "icon": "appliance"
  },
  {
    "name": "Iron Cooler with Motor",
    "category": "Metal & Plastic Appliances",
    "price": "₹30",
    "unit": "per kg",
    "icon": "cooler"
  },
  {
    "name": "Metal Appliances Heavy (Stabiliser / Inverter)",
    "category": "Metal & Plastic Appliances",
    "price": "₹50",
    "unit": "per kg",
    "icon": "inverter"
  },
  {
    "name": "Geyser",
    "category": "Metal & Plastic Appliances",
    "price": "₹200",
    "unit": "per piece",
    "icon": "geyser"
  },
  {
    "name": "Gym Equipment",
    "category": "Industrial & Fitness Equipment",
    "price": "₹25",
    "unit": "per kg",
    "icon": "gym"
  },
  {
    "name": "UPS",
    "category": "Industrial & Fitness Equipment",
    "price": "₹180",
    "unit": "per piece",
    "icon": "ups"
  },
  {
    "name": "Battery (Used with Inverters)",
    "category": "Electronics & E-Waste",
    "price": "₹90",
    "unit": "per kg",
    "icon": "battery"
  },
  {
    "name": "Laptop",
    "category": "Electronics & E-Waste",
    "price": "₹550",
    "unit": "per piece",
    "icon": "laptop"
  },
  {
    "name": "Computer CPU",
    "category": "Electronics & E-Waste",
    "price": "₹400",
    "unit": "per piece",
    "icon": "cpu"
  },
  {
    "name": "Printer / Scanner / Fax Machine / LCD TV / LED TV",
    "category": "Electronics & E-Waste",
    "price": "₹20",
    "unit": "per kg",
    "icon": "electronics"
  },
  {
    "name": "CRT Monitor",
    "category": "Electronics & E-Waste",
    "price": "₹150",
    "unit": "per piece",
    "icon": "monitor"
  },
  {
    "name": "CRT TV",
    "category": "Electronics & E-Waste",
    "price": "₹100",
    "unit": "per piece",
    "icon": "crt"
  },
  {
    "name": "Tablet",
    "category": "Electronics & E-Waste",
    "price": "₹40",
    "unit": "per piece",
    "icon": "tablet"
  },
  {
    "name": "Mobile",
    "category": "Electronics & E-Waste",
    "price": "₹150–200",
    "unit": "per piece",
    "icon": "mobile"
  },
  {
    "name": "Tyre",
    "category": "Electronics & E-Waste",
    "price": "₹5",
    "unit": "per kg",
    "icon": "tyre"
  },
  {
    "name": "E-Waste",
    "category": "Electronics & E-Waste",
    "price": "₹20",
    "unit": "per kg",
    "icon": "ewaste"
  },
  {
    "name": "Wire & Cable Scrap",
    "category": "Electronics & E-Waste",
    "price": "₹40",
    "unit": "per kg",
    "icon": "wire"
  },
  {
    "name": "Circuit Boards",
    "category": "Electronics & E-Waste",
    "price": "₹35–100",
    "unit": "per kg",
    "icon": "circuit"
  }
];
const items = ["Iron","Aluminium","Copper","Brass","Steel","Newspaper","Books","Cardboard","Plastic","E-Waste","Computers","Batteries","AC","Refrigerators","Wire and Cable"];
const featuredProducts = [
  {name:"Split or window AC",note:"1, 1.5 or 2 ton",price:"₹2,800 to ₹7,000",unit:"per piece",alt:"Scrap window and split air conditioner",image:"window_ac.png"},
  {name:"Fridge, single door",note:"",price:"₹500 to ₹700",unit:"per piece",alt:"Single door refrigerator scrap",image:"single_door_fridge.png"},
  {name:"Laptop",note:"",price:"₹550",unit:"per piece",alt:"Laptop computer scrap",image:"laptop.png"},
  {name:"Desktop CPU",note:"",price:"₹400",unit:"per piece",alt:"Desktop computer CPU scrap",image:"desktop_cpu.png"},
  {name:"Newspaper",note:"",price:"₹14",unit:"per kg",alt:"Stack of old newspapers for recycling",image:"newspaper_bundle.png"},
  {name:"Iron scrap",note:"Lokhand, MS",price:"₹26 to ₹30",unit:"per kg",alt:"Iron scrap metal pieces",image:"iron_scrap.png"},
  {name:"Copper scrap",note:"Tamba",price:"₹800",unit:"per kg",alt:"Copper pipe and metal offcuts scrap",image:"copper_scrap.png"},
  {name:"Battery scrap (inverter, UPS)",note:"",price:"₹90",unit:"per kg",alt:"Used inverter battery scrap",image:"battery_scrap.png"},
  {name:"Cardboard and cartons",note:"Puttha",price:"₹10",unit:"per kg",alt:"Flattened cardboard sheets and cartons for recycling",image:"cardboard_cartons.png"}
];
const AREA_LOCATIONS = [{"name":"Vishrantwadi","slug":"vishrantwadi","region":"Pune"},{"name":"Yerawada","slug":"yerawada","region":"Pune"},{"name":"Viman Nagar","slug":"viman-nagar","region":"Pune"},{"name":"Lohegaon","slug":"lohegaon","region":"Pune"},{"name":"Kharadi","slug":"kharadi","region":"Pune"},{"name":"Wagholi","slug":"wagholi","region":"Pune"},{"name":"Shivajinagar","slug":"shivajinagar","region":"Pune"},{"name":"Deccan","slug":"deccan","region":"Pune"},{"name":"Swargate","slug":"swargate","region":"Pune"},{"name":"Hadapsar","slug":"hadapsar","region":"Pune"},{"name":"Koregaon Park","slug":"koregaon-park","region":"Pune"},{"name":"Kondhwa","slug":"kondhwa","region":"Pune"},{"name":"Katraj","slug":"katraj","region":"Pune"},{"name":"Aundh","slug":"aundh","region":"Pune"},{"name":"Baner","slug":"baner","region":"Pune"},{"name":"Balewadi","slug":"balewadi","region":"Pune"},{"name":"Hinjewadi","slug":"hinjewadi","region":"Pune"},{"name":"Kothrud","slug":"kothrud","region":"Pune"},{"name":"Pashan","slug":"pashan","region":"Pune"},{"name":"Bopodi","slug":"bopodi","region":"Pune"},{"name":"Pune","slug":"pune","region":"Pune"},{"name":"Rahatani","slug":"rahatani","region":"PCMC"},{"name":"Pimple Saudagar","slug":"pimple-saudagar","region":"PCMC"},{"name":"Wakad","slug":"wakad","region":"PCMC"},{"name":"Pimple Gurav","slug":"pimple-gurav","region":"PCMC"},{"name":"Pimple Nilakh","slug":"pimple-nilakh","region":"PCMC"},{"name":"Kalewadi","slug":"kalewadi","region":"PCMC"},{"name":"Thergaon","slug":"thergaon","region":"PCMC"},{"name":"Bhosari","slug":"bhosari","region":"PCMC"},{"name":"Tathawade","slug":"tathawade","region":"PCMC"},{"name":"Punawale","slug":"punawale","region":"PCMC"},{"name":"Chinchwad","slug":"chinchwad","region":"PCMC"},{"name":"Pimpri","slug":"pimpri","region":"PCMC"},{"name":"Nigdi","slug":"nigdi","region":"PCMC"},{"name":"Ravet","slug":"ravet","region":"PCMC"},{"name":"Akurdi","slug":"akurdi","region":"PCMC"},{"name":"Moshi","slug":"moshi","region":"PCMC"},{"name":"Dighi","slug":"dighi","region":"PCMC"},{"name":"Kasarwadi","slug":"kasarwadi","region":"PCMC"},{"name":"Sangvi","slug":"sangvi","region":"PCMC"},{"name":"Dapodi","slug":"dapodi","region":"PCMC"},{"name":"Talawade","slug":"talawade","region":"PCMC"},{"name":"Nehru Nagar","slug":"nehru-nagar","region":"PCMC"},{"name":"Old Sangvi","slug":"old-sangvi","region":"PCMC"},{"name":"New Sangvi","slug":"new-sangvi","region":"PCMC"},{"name":"Sant Tukaram Nagar","slug":"sant-tukaram-nagar","region":"PCMC"}];

[{"name":"Pimpri Gaon","slug":"pimpri-gaon","region":"PCMC"},{"name":"Pimpri Colony","slug":"pimpri-colony","region":"PCMC"},{"name":"Chinchwad","slug":"chinchwad","region":"PCMC"},{"name":"Bhosari","slug":"bhosari","region":"PCMC"},{"name":"Akurdi","slug":"akurdi","region":"PCMC"},{"name":"Nigdi","slug":"nigdi","region":"PCMC"},{"name":"Rahatani","slug":"rahatani","region":"PCMC"},{"name":"Pimple Saudagar","slug":"pimple-saudagar","region":"PCMC"},{"name":"Wakad","slug":"wakad","region":"PCMC"},{"name":"Thergaon","slug":"thergaon","region":"PCMC"},{"name":"Kalewadi","slug":"kalewadi","region":"PCMC"},{"name":"Pimple Gurav","slug":"pimple-gurav","region":"PCMC"},{"name":"Pimple Nilakh","slug":"pimple-nilakh","region":"PCMC"},{"name":"Bhosari MIDC","slug":"bhosari-midc","region":"PCMC"},{"name":"Moshi","slug":"moshi","region":"PCMC"},{"name":"Chikhali","slug":"chikhali","region":"PCMC"},{"name":"Ravet","slug":"ravet","region":"PCMC"},{"name":"Punawale","slug":"punawale","region":"PCMC"},{"name":"Tathawade","slug":"tathawade","region":"PCMC"},{"name":"Aundh","slug":"aundh","region":"Pune"},{"name":"Baner","slug":"baner","region":"Pune"},{"name":"Hinjewadi","slug":"hinjewadi","region":"Pune"}];
const AREA_PAGE_SLUGS = new Set(["akurdi","aundh","baner","bhosari-midc","bhosari","chikhali","chinchwad","hinjewadi","kalewadi","moshi","nigdi","pimple-gurav","pimple-nilakh","pimple-saudagar","pimpri-colony","pimpri-gaon","punawale","rahatani","ravet","tathawade","thergaon","wakad"]);
const SITE_BASE = new URL(".", document.querySelector('script[src$="script.js"]').src).pathname;
const AREA_SHOP_ADDRESS = "Near Pawaneshwar Mandir, Pimpri Gaon, Pimpri Colony, Pimpri-Chinchwad, Maharashtra 411017";
const AREA_SERVICES = ["Household scrap collection","Office scrap clearance","Commercial scrap collection","Industrial and bulk scrap collection","Iron and metal scrap","Aluminium scrap","Copper scrap","E-waste collection","Old computers and laptops","ACs and electronic appliances","Furniture and bulky scrap","Shop and restaurant scrap"];
const AREA_MATERIALS = ["Iron and steel","Aluminium","Copper","Brass","Newspapers and books","Cardboard","Plastic","E-waste","Computers and laptops","Batteries","Wires and cables","ACs and refrigerators"];
const areaUrl = slug => SITE_BASE + "areas/" + slug + "/";
const areaWa = name => wa("Hello Grecycle Scrap Center, I would like to arrange a scrap pickup in " + name + ". Please confirm pickup availability and timing.");
function loadLeafletAssets() {
  if (window.L) return Promise.resolve();
  if (window.__grecycleLeafletPromise) return window.__grecycleLeafletPromise;
  window.__grecycleLeafletPromise = new Promise((resolve, reject) => {
    if (!document.querySelector('link[data-grecycle-leaflet]')) {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      css.dataset.grecycleLeaflet = "true";
      document.head.appendChild(css);
    }
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Map library could not be loaded"));
    document.head.appendChild(script);
  });
  return window.__grecycleLeafletPromise;
}
function AreaMap({location}) {
  useEffect(() => {
    let map, cancelled = false, started = false;
    const box = document.getElementById("grecycle-areas-map");
    if (!box) return;
    const geocode = async query => {
      const response = await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=" + encodeURIComponent(query), {headers:{"Accept":"application/json"}});
      if (!response.ok) throw new Error("Map lookup unavailable");
      const rows = await response.json();
      return rows[0] ? [Number(rows[0].lat),Number(rows[0].lon)] : null;
    };
    const initializeMap = async () => {
      if (started || cancelled) return;
      started = true;
      try {
        await loadLeafletAssets();
        if (cancelled) return;
        const hub = await geocode(AREA_SHOP_ADDRESS + ", Pune, India");
        const selectedRegion = location && location.region === "Pune" ? "Pune" : "Pimpri-Chinchwad";
        const selected = location ? await geocode(location.name + ", " + selectedRegion + ", Maharashtra, India") : null;
        if (cancelled) return;
        const fallback = [18.6298,73.7997];
        map = window.L.map(box,{scrollWheelZoom:false}).setView(hub || selected || fallback,12);
        window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
        const markers = window.L.featureGroup().addTo(map);
        if (hub) window.L.marker(hub).addTo(markers).bindPopup("<strong>Grecycle Scrap Center</strong><br>Shop / pickup hub");
        if (selected && location) window.L.marker(selected).addTo(markers).bindPopup("<strong>" + location.name + "</strong><br><span>Ask us to confirm pickup availability</span>").openPopup();
        if (hub && selected) map.fitBounds(markers.getBounds().pad(.25)); else if (hub || selected) map.setView(hub || selected,13);
        setTimeout(()=>{if(map)map.invalidateSize()},150);
      } catch (e) {
        if (!cancelled) box.innerHTML='<div class="area-map-fallback">The interactive map is temporarily unavailable. <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((location?location.name+", ":"")+AREA_SHOP_ADDRESS)+'">Open in Google Maps ↗</a></div>';
      }
    };
    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer.disconnect();
          initializeMap();
        }
      }, {rootMargin:"250px 0px"});
      observer.observe(box);
    } else initializeMap();
    return ()=>{cancelled=true;if(observer)observer.disconnect();if(map)map.remove()};
  },[location && location.slug]);
  return html`<div className="area-map-frame"><div id="grecycle-areas-map" className="area-map-canvas" role="img" aria-label=${location ? "Map showing shop and " + location.name : "Map showing Grecycle Scrap Center shop"}></div><div className="area-map-caption"><span className="area-map-dot"></span>${location ? "Shop hub and " + location.name : "Grecycle Scrap Center pickup hub"}</div></div>`;
}
function AreasSection() {
  const [selected,setSelected]=useState(null);
  const [enquiryArea,setEnquiryArea]=useState("");
  const [formValues,setFormValues]=useState({});
  const pcmc=AREA_LOCATIONS.filter(x=>x.region==="PCMC"), pune=AREA_LOCATIONS.filter(x=>x.region==="Pune");
  const openEnquiry=item=>{setEnquiryArea(item.name);setFormValues({});};
  const closeEnquiry=()=>setEnquiryArea("");
  const submitEnquiry=e=>{
    e.preventDefault();
    const data=new FormData(e.currentTarget);
    const fields=["Full Name","Phone Number","Selected City / Area","Scrap Material","Approximate Quantity","Pickup Address","Additional Message"];
    const keys=["name","phone","city","material","quantity","address","message"];
    const lines=fields.map((label,i)=>label+": "+(data.get(keys[i])||"Not provided"));
    const message="Hello Grecycle Scrap Center, I would like to arrange a scrap pickup.\\n\\n"+lines.join("\n");
    window.open(wa(message),"_blank","noopener,noreferrer");
  };
  const groupLinks=items=>items.map(item=>html`<button type="button" className="areas-location-button" key=${item.slug} onClick=${()=>openEnquiry(item)} onMouseEnter=${()=>setSelected(item)} onFocus=${()=>setSelected(item)}>${item.name}<span aria-hidden="true">↗</span></button>`);
  return html`<section id="areas" className="areas-section" aria-labelledby="areas-title"><div className="areas-shell">
    <div className="areas-kicker"><span></span> LOCAL SCRAP COLLECTION • PUNE &amp; PCMC</div>
    <div className="areas-heading-row"><div><h2 id="areas-title">Areas We Cover</h2><p>Based near Pimpri Gaon, we review scrap pickup requests from Pune and PCMC. Collection is confirmed only after checking the exact address, material and quantity.</p><p className="areas-locality-note"><strong>Localities to ask about:</strong> Hinjewadi, Wakad, Baner, Aundh, Balewadi, Pashan, Pimpri, Chinchwad, Bhosari, Akurdi, Nigdi, Moshi, Kharadi, Hadapsar, Viman Nagar, Wagholi, Mundhwa, Yerwada, Shivajinagar, Kothrud, Deccan, Swargate, Camp, Karve Nagar, Bopodi, Pune, Old Sangvi, New Sangvi and Sant Tukaram Nagar.</p></div><span className="areas-heading-mark" aria-hidden="true">⌖</span></div>
    <div className="areas-feature-grid"><div className="areas-map-column"><${AreaMap} location=${selected}/><p className="areas-map-help">Select a locality to preview its map location, or tap a location below to open its pickup enquiry.</p></div>
    <div className="areas-info-column">
      <article className="areas-info-card"><span className="areas-info-icon">⌂</span><div><h3>Visit Our Shop</h3><p>${AREA_SHOP_ADDRESS}</p><small>Operating hours: 8:00 AM – 10:00 PM.</small><a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=Near+Pawaneshwar+Mandir+Pimpri+Gaon+Pimpri+Colony+Pune">Get Google Maps directions ↗</a></div></article>
      <article className="areas-info-card areas-outside-card"><span className="areas-info-icon">＋</span><div><h3>Outside Our Regular Pickup Area?</h3><p>Have a large quantity of scrap or a commercial / industrial lot? Share your location and item details. Our team will confirm whether collection can be arranged.</p><a href=${wa("Hello Grecycle Scrap Center, I am outside your regular pickup areas and have bulk scrap. Can you check collection availability?")}>Ask about bulk pickup ↗</a></div></article>
      <div className="areas-quick-contact"><a href="tel:+918855884582">☎ Call +91 88558 84582</a><a target="_blank" rel="noopener noreferrer" href=${wa("Hello Grecycle Scrap Center, I want to check scrap pickup availability.")}>WhatsApp Us ↗</a></div>
    </div></div>
    <div className="areas-directory"><div className="areas-directory-heading"><div><span>FIND YOUR LOCALITY</span><h3>Choose your area</h3></div><p>Tap any location to view collection details, accepted materials and contact options.</p></div>
      <div className="areas-groups"><section className="areas-group"><h4><span>01</span> Pune</h4><div className="areas-location-links">${groupLinks(pune)}</div></section><section className="areas-group"><h4><span>02</span> PCMC</h4><div className="areas-location-links">${groupLinks(pcmc)}</div></section></div>
    </div>
    ${enquiryArea?html`<div className="pickup-modal-backdrop" role="presentation" onClick=${closeEnquiry}><section className="pickup-modal" role="dialog" aria-modal="true" aria-labelledby="pickup-modal-title" onClick=${e=>e.stopPropagation()}><button type="button" className="pickup-modal-close" aria-label="Close pickup enquiry form" onClick=${closeEnquiry}>×</button><div className="pickup-modal-kicker">Grecycle Scrap Center • PICKUP REQUEST</div><h3 id="pickup-modal-title">Book Your Scrap Pickup</h3><p className="pickup-modal-intro">Share your details and we’ll receive your enquiry directly on WhatsApp.</p><form className="pickup-enquiry-form" onSubmit=${submitEnquiry}><label>Full Name<input name="name" type="text" placeholder="Enter your full name" required/></label><label>Phone Number<input name="phone" type="tel" inputMode="tel" pattern="[0-9+() -]{7,18}" placeholder="Enter your phone number" required/></label><label>Selected City / Area<input name="city" type="text" value=${enquiryArea} readOnly required/></label><label>Scrap Material<select name="material" required defaultValue=""><option value="" disabled>Select scrap material</option><option>Iron / Metal</option><option>Aluminium</option><option>Copper</option><option>Newspaper / Paper</option><option>Cardboard</option><option>Old Computers / Laptops</option><option>E-waste</option><option>AC / Appliances</option><option>Furniture</option><option>Mixed / Industrial Scrap</option><option>Other</option></select></label><label>Approximate Quantity<input name="quantity" type="text" placeholder="e.g. 50 kg, 2 bags, bulk lot" required/></label><label className="pickup-form-full">Pickup Address<textarea name="address" rows="2" placeholder="Enter complete pickup address" required></textarea></label><label className="pickup-form-full">Additional Message<textarea name="message" rows="2" placeholder="Any additional details (optional)"></textarea></label><button className="pickup-submit-whatsapp" type="submit">Submit on WhatsApp <span>↗</span></button></form></section></div>`:null}
    </div></section>`;
}
function AreaDetail({area}) {
  const nearby=AREA_LOCATIONS.filter(x=>x.slug!==area.slug&&x.region===area.region&&AREA_PAGE_SLUGS.has(x.slug)).slice(0,6);
  useEffect(()=>{
    document.title="Scrap Pickup Enquiries in "+area.name+" | Grecycle Scrap Center";
    const meta=document.querySelector('meta[name="description"]'); if(meta)meta.content="Ask Grecycle Scrap Center about scrap pickup availability in "+area.name+". Share your exact address, scrap type and quantity for a collection check.";
    const canonical=document.querySelector('link[rel="canonical"]'); if(canonical)canonical.href=window.location.origin+window.location.pathname;
    let robots=document.querySelector('meta[name="robots"]');
    if(!robots){robots=document.createElement("meta");robots.name="robots";document.head.appendChild(robots);}
    robots.content="noindex,follow";
    window.scrollTo(0,0);
  },[area.slug]);
  return html`<main className="area-detail-page">
    <div className="area-detail-top"><a href=${SITE_BASE+"#areas"}>← Back to Areas We Cover</a><a href=${SITE_BASE}>Grecycle Scrap Center</a></div>
    <section className="area-detail-hero"><div className="areas-kicker"><span></span> Grecycle Scrap Center • ${area.region}</div><h1>Scrap Pickup in ${area.name}</h1><p>Looking to sell scrap in ${area.name}? Grecycle Scrap Center helps households, offices, shops and businesses arrange convenient scrap collection. Share your items, approximate quantity and exact address so our team can confirm pickup availability and timing.</p><div className="area-detail-actions"><a className="area-call-button" href="tel:+918855884582">☎ Call Now</a><a className="area-wa-button" target="_blank" rel="noopener noreferrer" href=${areaWa(area.name)}>WhatsApp Pickup ↗</a></div><small>Pickup is confirmed individually based on your exact address, scrap type and quantity.</small></section>
    <div className="area-detail-grid"><section className="area-detail-content">
      <article className="area-detail-card"><span className="areas-kicker">COLLECTION SERVICES</span><h2>Scrap collection services in ${area.name}</h2><p>We handle pickup enquiries for residential, workplace and bulk scrap in ${area.name}. Contact us with photos or an item list to help our team understand the collection.</p><div className="area-service-list">${AREA_SERVICES.map(s=>html`<span key=${s}><b>✓</b>${s}</span>`)}</div></article>
      <article className="area-detail-card"><span className="areas-kicker">MATERIALS WE COLLECT</span><h2>Accepted scrap materials</h2><div className="area-material-tags">${AREA_MATERIALS.map(s=>html`<span key=${s}>${s}</span>`)}</div><p className="area-detail-note">Final acceptance depends on material, condition, quantity and pickup assessment. Please confirm unusual or specialised items with our team.</p></article>
      <article className="area-detail-card"><span className="areas-kicker">PICKUP INFORMATION</span><h2>Home, office and bulk pickup</h2><div className="area-pickup-types"><div><b>⌂ Home pickup</b><p>Household metal, paper, appliances and other recyclable scrap.</p></div><div><b>▦ Office &amp; commercial</b><p>Office clear-outs, shop fixtures, computers, cables and business scrap.</p></div><div><b>⚙ Industrial &amp; bulk</b><p>Factories, workshops, warehouses and larger scrap lots. Contact us for an availability check.</p></div></div></article>
      <article className="area-detail-card"><span className="areas-kicker">LOCATION MAP</span><h2>Find ${area.name}</h2><${AreaMap} location=${area}/><a className="area-directions-link" target="_blank" rel="noopener noreferrer" href=${"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(area.name+", "+(area.region==="Pune"?"Pune":"Pimpri-Chinchwad")+", Maharashtra")}>Open ${area.name} in Google Maps ↗</a></article>
    </section><aside className="area-detail-sidebar"><article className="area-detail-card area-sidebar-contact"><h2>Book a scrap pickup</h2><p>Tell us what you want to sell and where the scrap is located.</p><a className="area-call-button" href="tel:+918855884582">Call +91 88558 84582</a><a className="area-wa-button" target="_blank" rel="noopener noreferrer" href=${areaWa(area.name)}>WhatsApp about ${area.name}</a><hr/><b>Shop address</b><p>${AREA_SHOP_ADDRESS}</p><a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=Near+Pawaneshwar+Mandir+Pimpri+Gaon+Pimpri+Colony+Pune">Shop directions ↗</a></article>
      <article className="area-detail-card"><h3>Questions about pickup in ${area.name}</h3><details><summary>Do you collect scrap from homes in ${area.name}?</summary><p>We accept home pickup enquiries in ${area.name}. Share your exact address and scrap details so the team can confirm availability.</p></details><details><summary>Do you collect office and commercial scrap?</summary><p>Contact us with the type and approximate quantity of scrap. We will check collection requirements and confirm.</p></details><details><summary>Can you collect industrial or bulk scrap?</summary><p>For larger lots, send an item list or photos on WhatsApp. Collection outside regular routes is assessed individually.</p></details><details><summary>How do I book a pickup?</summary><p>Call or WhatsApp +91 88558 84582 with your name, location and scrap details.</p></details></article></aside></div>
    <section className="area-nearby"><div><span className="areas-kicker">EXPLORE MORE</span><h2>Other areas we cover</h2></div><div>${nearby.map(x=>html`<a key=${x.slug} href=${areaUrl(x.slug)}>${x.name} ↗</a>`)}</div><a href=${SITE_BASE+"#areas"}>Back to all service areas</a></section>
  </main>`;
}
const faqs = [
  ["Which areas in Pune and Pimpri-Chinchwad can I ask about?","You can contact us to check pickup availability in Hinjewadi, Wakad, Baner, Aundh, Balewadi, Pashan, Pimpri, Chinchwad, Bhosari, Akurdi, Nigdi, Moshi, Kharadi, Hadapsar, Viman Nagar, Wagholi, Mundhwa, Yerwada, Shivajinagar, Kothrud, Deccan, Swargate, Camp and Karve Nagar. Collection is confirmed only after we check your exact address, material and quantity."],
  ["What types of scrap do you collect?","We buy iron, steel, copper, aluminium, brass, plastic, paper, cardboard, selected appliances, computers, batteries and e-waste. Ask us to confirm acceptance for unusual or specialised items."],
  ["Do you provide free scrap pickup in Pune?","Contact our team with your scrap details and pickup address. We will confirm collection availability and any applicable pickup conditions."],
  ["Do you collect scrap from offices, factories and commercial establishments?","Yes, we handle office clearances, factory scrap, industrial metal, machinery parts, shop fixtures and bulk commercial scrap enquiries."],
  ["How is the scrap price calculated?","Scrap valuation depends on the material type, quality, weight and prevailing market rates. Contact us for a quotation."],
  ["How can I schedule a scrap pickup?","You can call us or contact us on WhatsApp. Share your scrap details, approximate quantity and pickup location to arrange a collection enquiry."],
  ["Do you collect old computers, laptops and electronic waste?","Yes, we accept enquiries for old computers, laptops and various electronic scrap materials. Contact us to confirm the items accepted."],
  ["Do you offer bulk scrap collection in Bhosari MIDC and industrial areas?","We accept industrial and bulk scrap collection enquiries in Bhosari MIDC and nearby industrial areas. Contact our team to discuss your requirements."],
  ["How can I sell scrap from my home or apartment in Pune?","Simply contact us through WhatsApp or phone and share your scrap details and address. Our team will help you check pickup availability."],
  ["How can I contact Grecycle Scrap Center?","Call us at +91 88558 84582 or contact us through WhatsApp to enquire about scrap collection services in Pune and Pimpri-Chinchwad."]
];


const RATE_ICON_PATHS = {
cloth:["M13 12l7-5 4 4 4-4 7 5-4 8v17H17V20z","M20 7l4 4 4-4","M17 20h18"],
newspaper:["M13 9h26v31H13z","M8 14v27h26","M18 16h16M18 22h16M18 28h11M18 34h16"],
paper:["M15 7h19l7 7v27H15z","M34 7v8h7","M20 22h16M20 28h16M20 34h12"],
book:["M8 11q9-5 16 1q7-6 16-1v27q-9-5-16 1q-7-6-16-1z","M24 12v27","M12 17q6-2 9 1M28 18q5-3 9-1"],
cardboard:["M8 16l16-9 16 9-16 9z","M8 16v19l16 9 16-9V16","M24 25v19","M16 12l16 9"],
iron:["M8 29l7-15 8 5 7-11 11 8-8 17-18 5z","M15 30l6-5 6 3 7-8"],
plastic:["M17 9h14l3 6-2 25H16l-2-25z","M14 15h20M20 9V5h8v4","M19 23h10"],
glass:["M16 7h16l-2 30H18z","M16 15h16","M21 37v5h6v-5"],
steel:["M8 15l8-7h18l8 7-8 7H16z","M8 15v18l8 7h18l8-7V15","M16 22v18M34 22v18"],
aluminium:["M12 8h24v34H12z","M17 14h14M17 20h14M17 26h14","M8 12l4-4M36 8l4 4"],
brass:["M12 14h24v22H12z","M17 14V9h14v5","M17 23h14M17 29h14"],
copper:["M8 15q8-10 16 0t16 0","M8 22q8-10 16 0t16 0","M8 29q8-10 16 0t16 0","M8 36q8-10 16 0t16 0"],
ac:["M7 12h34v23H7z","M12 18h24M12 29h24","M15 35v5M33 35v5","M18 24l-2 3m10-3-2 3m10-3-2 3"],
fridge:["M13 5h22v38H13z","M13 22h22","M30 12v5M30 28v8"],
washer:["M9 7h30v36H9z","M9 15h30","M24 29a9 9 0 1 0 0 .1","M15 11h2m4 0h2"],
microwave:["M7 12h34v25H7z","M11 17h22v15H11z","M36 18v2m0 4v2m0 4v2"],
fan:["M24 22c-8-15-17-6-9 1-15 5-8 16 2 9 5 15 16 8 9-2 15-5 8-16-2-9z","M24 22v20","M19 42h10"],
appliance:["M10 10h28v31H10z","M16 16h16v12H16z","M18 35h2m8 0h2"],
cooler:["M8 12h32v29H8z","M13 18h22v16H13z","M17 22l14 8m0-8-14 8","M15 41v3m18-3v3"],
inverter:["M9 10h30v32H9z","M15 17h18v13H15z","M20 35h8","M24 19l-3 6h5l-2 4"],
geyser:["M13 7h22v35H13z","M17 12h14M17 17h14","M20 42v3m8-3v3","M24 23c-5 6 5 7 0 12"],
gym:["M8 18h6v16H8z","M34 18h6v16h-6z","M14 22h20v8H14z","M5 22v8m38-8v8"],
ups:["M10 9h28v34H10z","M17 15h14v9H17z","M19 32h10","M24 28v8"],
battery:["M12 12h24v29H12z","M19 7h10v5","M24 19v12m-6-6h12"],
laptop:["M11 9h26v23H11z","M6 36h36l-4 5H10z","M19 14h10v12H19z"],
cpu:["M13 13h22v22H13z","M18 18h12v12H18z","M8 18h5m-5 7h5m22-7h5m-5 7h5M18 8v5m7-5v5m7-5v5M18 35v5m7-5v5m7-5v5"],
electronics:["M8 12h32v24H8z","M12 16h24v15H12z","M18 40h12","M24 36v4"],
monitor:["M8 9h32v25H8z","M21 34v7m-8 0h22","M13 14h22v15H13z"],
crt:["M7 12l5-5h24l5 5v22l-5 5H12l-5-5z","M13 15h22v16H13z","M18 39v4m12-4v4"],
tablet:["M12 6h24v36H12z","M16 11h16v25H16z","M22 38h4"],
mobile:["M15 5h18v38H15z","M18 10h12v26H18z","M22 39h4"],
tyre:["M24 6a18 18 0 1 0 0 36a18 18 0 1 0 0-36","M24 13a11 11 0 1 0 0 22a11 11 0 1 0 0-22","M24 18v12m-6-6h12"],
ewaste:["M14 12h20l-2 29H16z","M12 12h24M20 7h8","M19 19v16m10-16v16"],
wire:["M8 12c0 20 32 4 32 24","M8 20c0 15 24 3 24 17","M8 28c0 10 16 2 16 9","M36 8l4 4-4 4"],
circuit:["M8 8h32v32H8z","M17 17h14v14H17z","M8 17h9m14 0h9M8 31h9m14 0h9M17 8v9m14-9v9M17 31v9m14-9v9"],
tin:["M12 8h24v34H12z","M12 15h24M17 22h14M17 29h14","M16 8V5h16v3"]
};
function RateIllustration({type}) {
  const paths=RATE_ICON_PATHS[type]||RATE_ICON_PATHS.ewaste;
  return React.createElement("svg",{viewBox:"0 0 48 48",className:"rate-illustration",role:"img","aria-hidden":"true"},
    paths.map((d,i)=>React.createElement("path",{key:i,d,fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})));
}
function Rates() {
  const [q,setQ]=useState("");
  const [category,setCategory]=useState("All");
  const [expanded,setExpanded]=useState(false);
  const [selected,setSelected]=useState(null);
  const [error,setError]=useState("");
  const visible=rates.filter(p=>(category==="All"||p.category===category)&&p.name.toLowerCase().includes(q.trim().toLowerCase()));
  const displayed=expanded?visible:visible.slice(0,10);
  const close=()=>{setSelected(null);setError("");};
  useEffect(()=>{
    if(!selected)return undefined;
    const onKey=e=>{if(e.key==="Escape")close();};
    document.addEventListener("keydown",onKey);
    document.body.classList.add("rate-modal-open");
    return ()=>{document.removeEventListener("keydown",onKey);document.body.classList.remove("rate-modal-open");};
  },[selected]);
  const submit=e=>{
    e.preventDefault();
    const d=Object.fromEntries(new FormData(e.currentTarget));
    const digits=(d.mobile||"").replace(/\D/g,"");
    if(!d.name.trim()||digits.length<7||digits.length>15||!d.quantity.trim()||!d.address.trim()){
      setError("Please enter your name, a valid mobile number, quantity and pickup address.");
      return;
    }
    setError("");
    const message=["Hello Grecycle Scrap Center,","","I want to sell the following scrap:","",
      "Product: "+selected.name,"Rate: "+selected.price+"/"+selected.unit.replace("per ",""),
      "Quantity: "+d.quantity,"Name: "+d.name,"Mobile: "+d.mobile,"Pickup Address: "+d.address,
      "Additional Message: "+(d.message||"Not provided"),"",
      "Please contact me regarding pickup and final pricing."].join("\n");
    window.open(wa(message),"_blank","noopener,noreferrer");
    close();
  };
  return React.createElement("section",{id:"rates",className:"rates-catalogue"},
    React.createElement("div",{className:"rates-catalogue-heading"},
      React.createElement("span",{className:"rates-eyebrow"},"Grecycle Scrap Center • SCRAP BUYING RATES"),
      React.createElement("h2",null,"Scrap Rates in Pune & Products"),
      React.createElement("p",null,"Explore our scrap buying rates and request your best pickup price directly on WhatsApp.")),
    React.createElement("label",{className:"rates-search-wrap"},
      React.createElement("span",{"aria-hidden":"true"},"⌕"),
      React.createElement("input",{type:"search","aria-label":"Search scrap products",placeholder:"Search scrap products...",value:q,onChange:e=>{setQ(e.target.value);setExpanded(false)}})),
    React.createElement("nav",{className:"rates-category-filters","aria-label":"Filter scrap prices by category"},["All",...Array.from(new Set(rates.map(p=>p.category)))].map(c=>React.createElement("button",{type:"button",key:c,className:category===c?"is-active":"", "aria-pressed":category===c,onClick:()=>{setCategory(c);setExpanded(false);}},c))),
    React.createElement("div",{className:"rates-results-count","aria-live":"polite"},visible.length+" products"),
    React.createElement("div",{className:"rates-product-grid"},displayed.map(p=>React.createElement("article",{className:"rates-product-card",key:p.name},
      React.createElement("div",{className:"rates-product-art"},React.createElement(RateIllustration,{type:p.icon})),
      React.createElement("div",{className:"rates-product-info"},React.createElement("h3",null,p.name),
        React.createElement("div",{className:"rates-product-price"},p.price),
        React.createElement("span",{className:"rates-product-unit"},p.unit)),
      React.createElement("button",{type:"button",className:"rates-inquiry-button","aria-label":"Get best price for "+p.name,onClick:()=>setSelected(p)},
        "Get Best Price",React.createElement("span",{"aria-hidden":"true"},"↗"))))),
    visible.length>10&&!expanded?React.createElement("div",{className:"rates-view-more-wrap"},React.createElement("button",{type:"button",className:"rates-view-more-button",onClick:()=>setExpanded(true)},"View More Products")):null,
    visible.length===0?React.createElement("p",{className:"rates-empty"},"No products match your search. Try another item name."):null,
    React.createElement("div",{className:"rates-contact-actions"},React.createElement("a",{href:"tel:+918855884582",className:"rates-call-button"},"Call for Pickup"),React.createElement("a",{href:"https://wa.me/918855884582?text=Hello%20Grecycle%2C%20I%20want%20to%20sell%20scrap",target:"_blank",rel:"noopener noreferrer",className:"rates-whatsapp-button"},"WhatsApp Enquiry ↗")),
    React.createElement("p",{className:"rates-disclaimer"},"Displayed rates are indicative buying rates and may vary with material quality, condition, quantity and market movement. Final pricing is confirmed after assessment. Rates are indicative and final prices are confirmed after material assessment."),
    selected?React.createElement("div",{className:"rate-modal-backdrop",onMouseDown:e=>{if(e.target===e.currentTarget)close();}},
      React.createElement("section",{className:"rate-inquiry-modal",role:"dialog","aria-modal":"true","aria-labelledby":"rate-modal-title"},
        React.createElement("button",{type:"button",className:"rate-modal-close","aria-label":"Close inquiry form",onClick:close},"×"),
        React.createElement("span",{className:"rates-eyebrow"},"Grecycle Scrap Center • PRODUCT ENQUIRY"),
        React.createElement("h3",{id:"rate-modal-title"},"Get Your Best Scrap Price"),
        React.createElement("div",{className:"rate-selected-product"},
          React.createElement("div",{className:"rate-modal-art"},React.createElement(RateIllustration,{type:selected.icon})),
          React.createElement("div",null,React.createElement("strong",null,selected.name),
            React.createElement("span",null,"Current listed rate: "+selected.price+"/"+selected.unit.replace("per ","")))),
        React.createElement("form",{className:"rate-inquiry-form",onSubmit:submit},
          React.createElement("label",null,"Customer Name",React.createElement("input",{name:"name",type:"text",placeholder:"Enter your full name",autoComplete:"name",required:true})),
          React.createElement("label",null,"Mobile Number",React.createElement("input",{name:"mobile",type:"tel",inputMode:"tel",placeholder:"Enter your mobile number",autoComplete:"tel",required:true})),
          React.createElement("label",null,"Selected Product",React.createElement("input",{name:"product",type:"text",value:selected.name,readOnly:true})),
          React.createElement("label",null,"Approximate Quantity",React.createElement("input",{name:"quantity",type:"text",placeholder:selected.unit==="per kg"?"e.g. 50 kg":"e.g. 2 pieces",required:true})),
          React.createElement("label",{className:"rate-form-full"},"Pickup Address",React.createElement("textarea",{name:"address",rows:2,placeholder:"Enter your complete pickup address",autoComplete:"street-address",required:true})),
          React.createElement("label",{className:"rate-form-full"},"Additional Message",React.createElement("textarea",{name:"message",rows:2,placeholder:"Any extra details (optional)"})),
          error?React.createElement("p",{className:"rate-form-error","role":"alert"},error):null,
          React.createElement("button",{type:"submit",className:"rate-submit-button"},"Submit Inquiry on WhatsApp",React.createElement("span",{"aria-hidden":"true"},"↗"))))
      ):null
   );
}

const ENQUIRY_PRODUCT_GROUPS = [
  { category: "Paper, Books & Cardboard", products: ["Cloth", "Newspaper", "Office Paper", "Books", "Cardboard"] },
  { category: "Metal, Plastic & Glass Scrap", products: ["Iron / MS Scrap", "Steel", "Aluminium", "Copper", "Brass", "Plastic Scrap", "Glass Scrap"] },
  { category: "Air Conditioners", products: ["Window / Split AC – 2 Ton", "Window / Split AC – 1.5 Ton", "Inverter Window / Split AC – 1.5 Ton", "Window / Split AC Indoor + Outdoor – 1 Ton", "Inverter Window / Split AC – 1 Ton"] },
  { category: "Refrigerators", products: ["Side-by-Side Refrigerator", "Single Door Refrigerator", "Double Door Refrigerator"] },
  { category: "Washing Machines & Kitchen Appliances", products: ["Fully Automatic Washing Machine – Top Load", "Fully Automatic Washing Machine – Front Load", "Microwave", "Induction Cooktop"] },
  { category: "Metal & Plastic Appliances", products: ["Motor / Ceiling Fan", "Plastic Cooler", "Vacuum Cleaner", "Mixer", "Iron Cooler with Motor", "Stabiliser", "Inverter", "Geyser"] },
  { category: "Industrial & Fitness Equipment", products: ["Gym Equipment", "UPS", "Industrial Machinery", "Industrial Equipment", "Factory / Workshop Metal Scrap"] },
  { category: "Electronics, Batteries & E-Waste", products: ["Used Inverter Battery", "Laptop", "Desktop Computer / CPU", "Printer", "Scanner", "Fax Machine", "LCD TV", "LED TV", "CRT Monitor", "CRT TV", "Tablet", "Mobile Phone", "Tyre", "E-Waste", "Wire & Cable Scrap", "Circuit Boards"] },
  { category: "Furniture, Fixtures & Bulky Scrap", products: ["Old Furniture", "Office Furniture", "Shop Counters", "Display Racks", "Storage Racks", "Commercial Kitchen Equipment", "Shop / Restaurant Fixtures"] },
  { category: "Other Scrap", products: ["Mixed / Unsorted Scrap", "Other / Not Listed"] }
];

function Form() {
  const [error, setError] = useState("");
  const [productQuery, setProductQuery] = useState("");
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [productMenuOpen, setProductMenuOpen] = useState(false);
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const allProducts = ENQUIRY_PRODUCT_GROUPS.flatMap(group => group.products);
  const filteredGroups = ENQUIRY_PRODUCT_GROUPS.map(group => ({
    ...group,
    products: group.products.filter(product => product.toLowerCase().includes(productQuery.trim().toLowerCase()))
  })).filter(group => group.products.length);
  const filteredProducts = filteredGroups.flatMap(group => group.products);

  function toggleProduct(product) {
    if (!allProducts.includes(product)) return;
    setSelectedProducts(current => current.includes(product)
      ? current.filter(item => item !== product)
      : [...current, product]);
    setError("");
    setProductQuery("");
    setProductMenuOpen(true);
    setActiveProductIndex(0);
  }
  function removeProduct(product) {
    setSelectedProducts(current => current.filter(item => item !== product));
  }
  function send(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    if (!d.Name.trim() || !d.Address.trim() || !/^(91)?[6-9]\d{9}$/.test(d.Phone.replace(/[+\s()-]/g, "")))
      return setError("Enter your name, a valid mobile number and the pickup address.");
    if (!selectedProducts.length || selectedProducts.some(product => !allProducts.includes(product)))
      return setError("Please select at least one product from the list.");
    setError("");
    d.Products = selectedProducts.join(", ");
    location.href = wa("Pickup enquiry\\n" + Object.entries(d).map(x => x.join(": ")).join("\\n"));
  }
  function handleProductKeyDown(e) {
    if (e.key === "Escape") { setProductMenuOpen(false); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); setProductMenuOpen(true); setActiveProductIndex(i => Math.min(i + 1, filteredProducts.length - 1)); return; }
    if (e.key === "ArrowUp") { e.preventDefault(); setActiveProductIndex(i => Math.max(i - 1, 0)); return; }
    if (e.key === "Enter" && productMenuOpen && filteredProducts.length) { e.preventDefault(); toggleProduct(filteredProducts[Math.max(0, Math.min(activeProductIndex, filteredProducts.length - 1))]); }
  }
  return html`<section id="contact">
    <div className="pickup-nature-layer" aria-hidden="true">
      <div className="pickup-plant pickup-plant-left"><i className="pickup-stem"></i><i className="pickup-leaf leaf-a"></i><i className="pickup-leaf leaf-b"></i><i className="pickup-leaf leaf-c"></i><i className="pickup-leaf leaf-d"></i><i className="pickup-leaf leaf-e"></i></div>
      <div className="pickup-plant pickup-plant-right"><i className="pickup-stem"></i><i className="pickup-leaf leaf-a"></i><i className="pickup-leaf leaf-b"></i><i className="pickup-leaf leaf-c"></i><i className="pickup-leaf leaf-d"></i><i className="pickup-leaf leaf-e"></i></div>
      <i className="pickup-falling-leaf fall-a"></i><i className="pickup-falling-leaf fall-b"></i><i className="pickup-falling-leaf fall-c"></i><i className="pickup-falling-leaf fall-d"></i><i className="pickup-falling-leaf fall-e"></i><i className="pickup-falling-leaf fall-f"></i>
    </div>
    <h2>Request Scrap Pickup in Pune</h2><form onSubmit=${send} noValidate>
    <label className="enquiry-form-label">Your Name<input name="Name" placeholder="Enter your name" aria-label="Your Name" autoComplete="name" required /></label>
    <label className="enquiry-form-label">Phone Number<input name="Phone" type="tel" inputMode="tel" placeholder="Enter your phone number" aria-label="Phone Number" autoComplete="tel" required /></label>
    <div className="enquiry-product-field">
      <label htmlFor="enquiry-product-search">Select Products <span className="enquiry-product-hint">(choose one or more)</span></label>
      <input id="enquiry-product-search" type="search" role="combobox" aria-autocomplete="list" aria-expanded=${productMenuOpen} aria-controls="enquiry-product-options" aria-label="Search and select multiple scrap products" placeholder="Search products (e.g. copper, AC, laptop)..." value=${productQuery} onFocus=${()=>setProductMenuOpen(true)} onBlur=${()=>window.setTimeout(()=>setProductMenuOpen(false),160)} onChange=${e=>{setProductQuery(e.target.value);setProductMenuOpen(true);setActiveProductIndex(0);}} onKeyDown=${handleProductKeyDown} autoComplete="off" />
      ${selectedProducts.length?html`<div className="enquiry-selected-products" aria-label="Selected products">
        <div className="enquiry-selected-products-heading"><span>${selectedProducts.length} selected</span><button type="button" onClick=${()=>setSelectedProducts([])}>Clear all</button></div>
        <div className="enquiry-selected-product-chips">${selectedProducts.map(product=>html`<span className="enquiry-selected-product-chip" key=${product}>${product}<button type="button" aria-label=${"Remove "+product} onClick=${()=>removeProduct(product)}>×</button></span>`)}</div>
      </div>`:null}
      ${selectedProducts.map(product=>html`<input type="hidden" name="Products" value=${product} key=${product} />`)}
      ${productMenuOpen?html`<div className="enquiry-product-options" id="enquiry-product-options" role="listbox" aria-multiselectable="true" aria-label="Available scrap products">
        ${filteredGroups.length?filteredGroups.map(group=>html`<div className="enquiry-product-group" key=${group.category}>
          <div className="enquiry-product-group-title">${group.category}</div>
          ${group.products.map(product=>html`<button type="button" role="option" aria-selected=${selectedProducts.includes(product)} className="enquiry-product-option" key=${product} onPointerDown=${e=>e.preventDefault()} onMouseDown=${e=>e.preventDefault()} onClick=${()=>toggleProduct(product)}><span className="enquiry-product-checkbox" aria-hidden="true">${selectedProducts.includes(product)?"✓":""}</span>${product}</button>`)}
        </div>`):html`<p className="enquiry-product-empty">No matching products. Try another search or choose “Other / Not Listed”.</p>`}
      </div>`:null}
    </div>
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
        <span className="faq-eyebrow">Grecycle Scrap Center</span>
        <h2 id="faq-title">Scrap Pickup in Pune: Frequently Asked Questions</h2>
        <p>Everything you need to know about scrap collection in Pune and Pimpri-Chinchwad.</p>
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
    const targets = hero.querySelectorAll('.hero-copy > *');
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
        if (copy) copy.style.transform = 'translate3d(' + (x*-5).toFixed(1) + 'px,' + (y*-4).toFixed(1) + 'px,0)';
      });
    };
    const leave = () => { hero.style.setProperty('--pointer-x','0'); hero.style.setProperty('--pointer-y','0'); if(copy) copy.style.transform=''; };
    const scroll = () => { const rect=hero.getBoundingClientRect(); hero.style.setProperty('--scroll-shift', Math.max(-24,Math.min(24,-rect.top*.08))+'px'); };
    hero.addEventListener('pointermove',move,{passive:true}); hero.addEventListener('pointerleave',leave);
    window.addEventListener('scroll',scroll,{passive:true});
    return () => { hero.removeEventListener('pointermove',move); hero.removeEventListener('pointerleave',leave); window.removeEventListener('scroll',scroll); window.removeEventListener('scroll',updateHeader); if (navToggle) navToggle.removeEventListener('click', toggleMenu); navLinks.forEach(link => link.removeEventListener('click', closeMenu)); closeMenu(); if(frame) cancelAnimationFrame(frame); };
  }, []);
  const areaMatch=window.location.pathname.match(/\/areas\/([^/]+)\/?$/);
  const currentArea=areaMatch&&AREA_LOCATIONS.find(item=>item.slug===areaMatch[1]);
  if(currentArea)return html`<${AreaDetail} area=${currentArea} />`;
  return html`<div>
    <header className="site-header">
      <a className="site-brand" href="#home" aria-label="Grecycle Scrap Center home"><img src="https://raw.githubusercontent.com/grecyclescrapcenter-png/grecycle-scrap-center-1/main/Logo2.png" alt="Grecycle Scrap Center" width="190" height="58" loading="eager" decoding="sync" fetchpriority="high" /></a>
      <button className="nav-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="grecycle-main-nav"><span></span><span></span><span></span></button>
      <nav id="grecycle-main-nav" className="main-nav" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#buy">What we buy</a>
        <a href="#rates">Scrap rates</a>
        <a href="#about">About</a>
        <a href="https://www.google.com/search?q=Grecycle+Scrap+Center+reviews" target="_blank" rel="noopener noreferrer">Reviews</a>
        <a href="#areas">Areas</a>
        <a href="#faq">FAQ</a>
        <a href="#contact">Inquiry</a>
      </nav>
      <div className="site-language-switch" role="group" aria-label="Choose website language"><span className="language-switch-icon" aria-hidden="true">文</span><div className="language-toggle"><span className="language-toggle-thumb" aria-hidden="true"></span><button type="button" className="language-option is-active" data-language="en" aria-pressed="true" onClick=${changeSiteLanguage}>EN</button><button type="button" className="language-option" data-language="hi" aria-pressed="false" onClick=${changeSiteLanguage}>हिंदी</button></div></div>
      <div id="google_translate_element" className="google-translate-hidden" aria-hidden="true"></div>
      <a className="nav-call" href=${"tel:" + PHONE}>Call Now <span aria-hidden="true">☎</span></a>
    </header>
    <section id="home" className="hero" aria-label="Grecycle Scrap Center introduction">
      <div className="hero-backdrop" aria-hidden="true"></div><div className="hero-ambient" aria-hidden="true"></div><div className="hero-particles" aria-hidden="true"></div>
      <div className="hero-copy">
        <div className="hero-eyebrow"><span className="status-dot"></span> FREE DOORSTEP SCRAP PICKUP</div>
        <h1><span className="hero-word">Scrap</span> <span className="hero-word hero-word-trusted">Dealer</span> <span className="hero-word">in</span> <span className="hero-word">Pune</span> <span className="hero-word">&amp;</span> <span className="hero-word">Pimpri-Chinchwad</span></h1>
        <p>Sell iron, copper, aluminium, steel, paper, plastic, appliances and e-waste to Grecycle Scrap Center. We review household, office and business scrap pickup requests across Pune; availability is confirmed for your exact address, material and quantity.</p>
        <div className="hero-actions">
          <a className="hero-call" href=${"tel:" + PHONE}>Call for Free Pickup <span className="hero-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.24.19 2.45.56 3.57a1 1 0 01-.25 1.02l-2.19 2.2z"/></svg></span></a>
          <a className="hero-whatsapp" href="https://wa.me/918855884582?text=Hello%20Grecycle%2C%20I%20want%20to%20sell%20scrap">WhatsApp Us <span className="hero-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M20.52 3.48A11.83 11.83 0 0012.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.15 1.6 5.96L.12 24l6.31-1.65a11.9 11.9 0 005.67 1.44h.01c6.55 0 11.88-5.33 11.88-11.88a11.8 11.8 0 00-3.47-8.43zM12.1 21.77a9.9 9.9 0 01-5.05-1.39l-.36-.21-3.75.98 1-3.66-.24-.38a9.85 9.85 0 01-1.52-5.23c0-5.47 4.45-9.92 9.93-9.92a9.86 9.86 0 017.02 2.91 9.86 9.86 0 012.9 7.02c0 5.48-4.45 9.93-9.93 9.93zm5.45-7.43c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35z"/></svg></span></a>
        </div>
        <div className="hero-trust"><span className="trust-stars" aria-hidden="true">★★★★★</span><span>Google Reviews · See What Our Customers Say · Local scrap pickup across Pune &amp; Pimpri-Chinchwad</span></div>
      </div>
    </section>
    <section id="buy" className="buy-showcase">
      <div className="buy-heading-row">
        <div className="buy-heading-copy">
          <span className="buy-heading-eyebrow"><i aria-hidden="true"></i> PUNE’S TRUSTED SCRAP PARTNER</span>
          <h2>Scrap Buyers in Pune<br/><span>What We Buy <b>&amp;</b> What We Pay</span></h2>
          <p>Fair rates. Easy pickup. Responsible recycling.</p>
        </div>
        <a className="buy-rates-link" href="#rates">See all 42 rates <span aria-hidden="true">↗</span></a>
      </div>
      <div className="buy-products-grid">${featuredProducts.map((p, i) => html`
        <article className="buy-product-card" key=${p.name}>
          <div className="product-image"><img src=${new URL(p.image, document.baseURI).href} alt=${p.alt} width="80" height="80" loading="lazy" decoding="async" /></div>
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
    <div className="grecycle-marquee" role="region" aria-label="Grecycle Scrap Center">
      <div className="grecycle-marquee-track" aria-hidden="true">
        <div className="grecycle-marquee-group">
          <span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span>
        </div>
        <div className="grecycle-marquee-group" aria-hidden="true">
          <span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span>
        </div>
      </div>
    </div>
    <${Rates} />
    <section id="how" className="how-section">
  <h2>How Scrap Pickup Works in Pune</h2>
  <div className="how-layout">
    <div className="how-steps">
      ${["Contact Grecycle","Share Scrap Details","Schedule Free Pickup","Transparent Weighing","Get Paid"].map((s, i) => html`
        <article className="how-step" key=${s}>
          <span className="how-step-number">0${i + 1}</span>
          <h3>${s}</h3>
        </article>`)}
    </div>
    <div className="how-visual">
      <img src="How%20It%20Works_%20Scrap%20Recycling%20Guide.png" alt="How the Grecycle scrap collection process works: contact us, share scrap details, schedule pickup and get paid" width="1536" height="1024" loading="lazy" decoding="async" />
    </div>
  </div>
</section>
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="about-copy about-reveal">
        <span className="about-eyebrow"><i aria-hidden="true"></i> ABOUT GRE CYCLE</span>
        <h2 id="about-title">Scrap Collection &amp; Recycling in Pune</h2>
        <p>At Grecycle, we believe scrap is not waste but an opportunity to build a cleaner and more sustainable future. We are a trusted scrap collection and recycling service helping households, offices, commercial spaces and industries sell unwanted scrap conveniently. Whether you are looking for a scrap dealer near you or a scrap shop in Pune, our Pimpri Gaon team makes the process simple, from old ACs, refrigerators and computers to iron, aluminium, copper, paper and cardboard. We offer convenient doorstep pickup, transparent weighing and fair pricing, with pickup availability confirmed before scheduling. Our goal is to make scrap selling a smooth, transparent and rewarding experience for everyone.</p>
        <div className="about-highlights" aria-label="Grecycle service highlights">
          <div className="about-highlight" key="0"><span aria-hidden="true">✓</span>A Wide Range of Scrap Materials</div><div className="about-highlight" key="1"><span aria-hidden="true">✓</span>Free Doorstep Scrap Pickup</div><div className="about-highlight" key="2"><span aria-hidden="true">✓</span>Transparent Weighing</div><div className="about-highlight" key="3"><span aria-hidden="true">✓</span>Fair and Competitive Scrap Rates</div><div className="about-highlight" key="4"><span aria-hidden="true">✓</span>Fast Cash or UPI Payments</div><div className="about-highlight" key="5"><span aria-hidden="true">✓</span>Residential, Commercial and Industrial Collection</div>
        </div>
        <div className="about-actions">
          <a className="about-primary" href="#how">Know More About Us <span aria-hidden="true">↗</span></a>
          <a className="about-secondary" href="#contact">Contact Our Team</a>
        </div>
      </div>
      <div className="about-image-wrap about-reveal">
        <img className="about-image" src="https://raw.githubusercontent.com/grecyclescrapcenter-png/grecycle-scrap-center-1/main/Grecycle%20Scrap%20Center%20Team%20photo.png" alt="Grecycle Scrap Center team photograph" width="1398" height="1122" loading="lazy" decoding="async" />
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
            <article className="review-card review-small review-reveal">
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p>Excellent service and a smooth pickup experience. The team was helpful, punctual and offered clear pricing.</p>
              <div className="review-customer"><span className="review-avatar avatar-blue">R</span><strong>Raj</strong></div>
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
    <div className="grecycle-marquee" role="region" aria-label="Grecycle Scrap Center">
      <div className="grecycle-marquee-track" aria-hidden="true">
        <div className="grecycle-marquee-group">
          <span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span>
        </div>
        <div className="grecycle-marquee-group" aria-hidden="true">
          <span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span>
        </div>
      </div>
    </div>
    <${AreasSection} />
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
            <img src="https://raw.githubusercontent.com/grecyclescrapcenter-png/grecycle-scrap-center-1/main/Green%20Excavator%20Sorting%20Scrap%20Metal.png" alt="Green excavator sorting scrap metal at an industrial recycling yard" width="1536" height="1024" loading="lazy" decoding="async"/>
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
    <div className="grecycle-marquee" role="region" aria-label="Grecycle Scrap Center">
      <div className="grecycle-marquee-track" aria-hidden="true">
        <div className="grecycle-marquee-group">
          <span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span>
        </div>
        <div className="grecycle-marquee-group" aria-hidden="true">
          <span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span>
        </div>
      </div>
    </div>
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
            <img className="grecycle-truck-image" src="https://raw.githubusercontent.com/grecyclescrapcenter-png/grecycle-scrap-center-1/main/Eco%20Scrap%20Recycling%20Truck.png" alt="Gre Cycle eco scrap recycling truck" width="1774" height="887" loading="lazy" decoding="async" />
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
    <div className="grecycle-marquee" role="region" aria-label="Grecycle Scrap Center">
      <div className="grecycle-marquee-track" aria-hidden="true">
        <div className="grecycle-marquee-group">
          <span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span>
        </div>
        <div className="grecycle-marquee-group" aria-hidden="true">
          <span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span>
        </div>
      </div>
    </div>
    <${Form} />
    <div className="grecycle-marquee" role="region" aria-label="Grecycle Scrap Center">
      <div className="grecycle-marquee-track" aria-hidden="true">
        <div className="grecycle-marquee-group">
          <span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span>
        </div>
        <div className="grecycle-marquee-group" aria-hidden="true">
          <span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span><span>Grecycle Scrap Center <b>•</b></span>
        </div>
      </div>
    </div>
    <footer className="grecycle-contact-footer" id="contact-details">
      <div className="grecycle-contact-shell">
        <div className="grecycle-contact-info">
          
          <a className="grecycle-footer-logo" href="#home" aria-label="Grecycle Scrap Center home"><img src="https://raw.githubusercontent.com/grecyclescrapcenter-png/grecycle-scrap-center-1/main/Logo2.png" alt="Grecycle Scrap Center official logo" width="290" height="140" loading="lazy" decoding="async" /></a><h2>Grecycle <em>Scrap Center</em></h2>
          <p className="grecycle-footer-description">Your trusted scrap collection and recycling partner in Pimpri-Chinchwad and Pune. We provide convenient scrap pickup services for homes, offices, shops and industries.</p>
          <div className="grecycle-footer-detail"><span aria-hidden="true">☎</span><div><small>CALL US</small><a href="tel:+918855884582">+91 88558 84582</a></div></div>
          <div className="grecycle-footer-detail"><span aria-hidden="true">✉</span><div><small>EMAIL US</small><a href="mailto:grecyclescrapcenter@gmail.com">grecyclescrapcenter@gmail.com</a></div></div>
          <div className="grecycle-footer-detail"><span aria-hidden="true">◷</span><div><small>OPENING HOURS</small><p>8:00 AM – 10:00 PM</p></div></div>
          <div className="grecycle-footer-detail"><span aria-hidden="true">⌖</span><div><small>BUSINESS ADDRESS</small><p>Near Pawaneshwar Mandir, Pimpri Gaon, Pimpri Colony, Pimpri-Chinchwad, Pune, Maharashtra 411017.</p></div></div>
          <div className="grecycle-footer-actions">
            <a className="grecycle-footer-whatsapp" href="https://wa.me/918855884582" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">◉</span> WhatsApp Us <b aria-hidden="true">↗</b></a>
            <a className="grecycle-footer-profile" href="https://share.google/NzBskHmkRhqEyQV64" target="_blank" rel="noopener noreferrer">View Our Google Business Profile <b aria-hidden="true">↗</b></a>
          </div>
          <div className="grecycle-footer-social" aria-label="Follow Grecycle Scrap Center on social media">
            <span className="grecycle-footer-social-label">FOLLOW US</span>
            <div className="grecycle-footer-social-links">
              <a className="grecycle-social-link grecycle-social-instagram" href="https://www.instagram.com/grecycle_scrap_center?bqrl=MTNpMHNua2w0cDlzOQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Follow Grecycle Scrap Center on Instagram" title="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.25" fill="currentColor"/></svg>
                <span>Instagram</span>
              </a>
              <a className="grecycle-social-link grecycle-social-facebook" href="https://www.facebook.com/share/1GynUDAnNH/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Visit Grecycle Scrap Center on Facebook" title="Facebook">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8z"/></svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
        <div className="grecycle-footer-map-column">
          <div className="grecycle-footer-map-heading"><div><span>FIND OUR LOCATION</span><h3>Visit Our Scrap Center</h3></div><span className="grecycle-footer-map-pin" aria-hidden="true">⌖</span></div>
          <div className="grecycle-footer-map-frame"><iframe title="Grecycle Scrap Center business location near Pawaneshwar Mandir, Pimpri Gaon" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Near+Pawaneshwar+Mandir,+Pimpri+Gaon,+Pimpri+Colony,+Pimpri-Chinchwad,+Pune,+Maharashtra+411017&output=embed" allowFullScreen></iframe></div>
          <a className="grecycle-footer-directions" href="https://www.google.com/maps/dir/?api=1&destination=Near+Pawaneshwar+Mandir,+Pimpri+Gaon,+Pimpri+Colony,+Pimpri-Chinchwad,+Pune,+Maharashtra+411017" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">↗</span> Get Directions</a>
        </div>
      </div>
      <div className="grecycle-footer-bottom"><span>Copyright © 2026 Grecycle Scrap Center. All Rights Reserved.</span><span>LESS WASTE. MORE VALUE. <b>♻</b></span></div>
    </footer>
    <div className="float"><a className="btn lime" href=${"tel:" + PHONE}>Call</a><a className="btn" href=${wa("Hello Grecycle")}>WhatsApp</a></div></div>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
window.googleTranslateElementInit=function(){
  const mount=document.getElementById("google_translate_element");
  if(!mount){setTimeout(window.googleTranslateElementInit,100);return;}
  if(mount.dataset.ready)return;
  mount.dataset.ready="true";
  new google.translate.TranslateElement({pageLanguage:"en",includedLanguages:"en,hi",autoDisplay:false},"google_translate_element");
};
