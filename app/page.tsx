"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, Menu, X, Megaphone, PenTool, Monitor, Smartphone,
  Clapperboard, Workflow, Sparkles, MoveUpRight, Check, Send, Instagram,
  Linkedin, Facebook, MousePointer2, Layers3, Zap, Target, Globe2
} from "lucide-react";

const services = [
  { icon: Megaphone, number: "01", title: "Digital marketing", desc: "Campaigns built around your audience, business goals and measurable growth.", tags: ["Meta ads", "Lead generation", "Strategy"], detail: "Reach the right people with campaigns built around your business goals. We help shape the offer, audience, creative direction and campaign structure, then use performance insights to guide improvements.", deliverables: ["Meta campaign planning and setup", "Audience and offer strategy", "Ad creative direction", "Lead generation campaigns", "Performance review and optimisation"] },
  { icon: PenTool, number: "02", title: "Creative & design", desc: "Distinctive visuals that make your brand recognisable, consistent and memorable.", tags: ["Brand identity", "Social creatives", "Ad design"], detail: "Build a recognisable visual language across every customer touchpoint. From a consistent brand identity to campaign-ready graphics, every asset is designed with clarity and purpose.", deliverables: ["Brand identity and visual direction", "Social media post designs", "Advertising creatives", "Marketing collateral", "Campaign design systems"] },
  { icon: Monitor, number: "03", title: "Website development", desc: "Fast, polished digital experiences designed to turn attention into enquiries.", tags: ["Business websites", "Landing pages", "WordPress"], detail: "Turn your online presence into a clear, credible experience that guides visitors towards action. We design and build responsive websites around your brand, content and enquiry goals.", deliverables: ["Business and portfolio websites", "Landing pages", "WordPress development", "Responsive design", "Basic on-page SEO setup"] },
  { icon: Smartphone, number: "04", title: "Social media", desc: "A considered content presence that keeps your brand relevant and connected.", tags: ["Content strategy", "Management", "Analytics"], detail: "Stay consistent and connected with a social presence that reflects your brand. We bring planning, creative execution and day-to-day management together so your channels have a clear direction.", deliverables: ["Content calendar and planning", "Profile and page management", "Post scheduling and publishing", "Community response coordination", "Performance insights"] },
  { icon: Clapperboard, number: "05", title: "Video & content", desc: "Scroll-stopping short-form content and promotional assets with a clear purpose.", tags: ["Reels", "Commercial shoots", "Promos"], detail: "Make your message easier to notice and remember through purposeful visual storytelling. We create short-form and promotional content shaped for your audience, platform and campaign objective.", deliverables: ["Reels and short-form videos", "Promotional video concepts", "Commercial shoot coordination", "Editing and format adaptation", "Creative scripting support"] },
  { icon: Workflow, number: "06", title: "Automation & systems", desc: "Smarter workflows that help teams respond faster and manage leads better.", tags: ["CRM solutions", "WhatsApp", "Automation"], detail: "Reduce repetitive work and keep enquiries organised with practical digital systems. We help connect lead capture, follow-ups and customer communication into workflows that are easier to manage.", deliverables: ["CRM setup and workflow planning", "WhatsApp communication workflows", "Lead capture and organisation", "Follow-up automation", "Process improvement consulting"] }
];

const process = [
  ["01", "Discover", "We learn about your business, audience and ambitions."],
  ["02", "Strategise", "We shape a practical direction around your goals."],
  ["03", "Create", "Design, content and technology come together."],
  ["04", "Launch", "We bring the work into the world with care."],
  ["05", "Optimise", "We review, refine and keep moving forward."]
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState<typeof services[number] | null>(null);
  const [form, setForm] = useState({ name: "", business: "", email: "", phone: "", service: "", budget: "", message: "" });

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  function submitEnquiry(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`New website enquiry — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nBusiness: ${form.business}\nEmail: ${form.email}\nWhatsApp: ${form.phone}\nService: ${form.service}\nBudget: ${form.budget}\n\nProject:\n${form.message}`
    );
    window.location.href = `mailto:digimademedia@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <main>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="nav-wrap">
        <nav className="nav glass">
          <a className="brand" href="#home" aria-label="DigiMaDe Media home">
            <span className="brand-mark"><img src="/digimade-icon.png" alt="" /></span>
            <span className="brand-copy">DigiMaDe <small>MEDIA</small></span>
          </a>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["About", "Founder", "Services", "Work", "Process"].map(item => <a key={item} href={item === "Founder" ? "#founder" : `#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
            <a className="mobile-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight size={15}/></a>
          </div>
          <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={16}/></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </nav>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>
            <span className="status-dot" /> INDEPENDENT CREATIVE GROWTH STUDIO
          </motion.div>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp}>
            We make brands<br/> <span className="gradient-text">impossible</span> to<br/> ignore<span className="period">.</span>
          </motion.h1>
          <motion.p className="hero-lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45, duration: .8 }}>
            Creative design, intelligent marketing and digital technology — working together to move your business forward.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .6 }}>
            <a className="button button-primary" href="#contact">Let's build something great <ArrowUpRight size={17}/></a>
            <a className="text-link" href="#work">Explore our work <span>↓</span></a>
          </motion.div>
          <motion.div className="hero-footnote" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9 }}>
            <span className="mini-avatar">D</span><span>Strategy meets creativity.<br/><b>Built around your next move.</b></span>
          </motion.div>
        </div>

        <motion.div className="hero-art" initial={{ opacity: 0, scale: .88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: .2 }}>
          <div className="art-grid"/>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
          <div className="orb-core"><div className="orb-shine"/><img className="hero-growth-icon" src="/digimade-icon.png" alt="DigiMaDe growth symbol"/><span className="growth-trace"/></div>
          <div className="orb-label label-top"><Sparkles size={14}/> IDEAS IN MOTION</div>
          <div className="float-card float-card-one"><span className="float-icon"><Target size={17}/></span><span><b>Strategy first</b><small>Purposeful growth</small></span></div>
          <div className="float-card float-card-two"><span className="float-icon"><Zap size={17}/></span><span><b>Creative energy</b><small>Made to stand out</small></span></div>
          <div className="art-caption">DIGITAL, REIMAGINED <span>01 / 05</span></div>
        </motion.div>
        <div className="scroll-cue"><span/> SCROLL TO EXPLORE</div>
      </section>

      <section className="intro section-shell" id="about">
        <div className="section-kicker">01 / THE BIGGER PICTURE</div>
        <div className="intro-grid">
          <h2>Good businesses<br/>deserve <span className="gradient-text">great</span><br/>digital experiences.</h2>
          <div className="intro-copy"><p>We bring strategy, creativity and technology into one connected approach — helping ambitious businesses build a stronger presence, reach the right people and create momentum.</p><a className="under-link" href="#contact">Get to know us <ArrowUpRight size={16}/></a></div>
        </div>
        <div className="principles">
          <div><span>01</span><b>Think clearly</b><small>Strategy before execution.</small></div>
          <div><span>02</span><b>Create boldly</b><small>Distinctive work with purpose.</small></div>
          <div><span>03</span><b>Build smarter</b><small>Technology that works for you.</small></div>
          <div><span>04</span><b>Keep improving</b><small>Progress over empty promises.</small></div>
        </div>
      </section>


      <section className="founder-section section-shell" id="founder">
        <div className="founder-visual">
          <div className="founder-monogram">AJ<span>.</span></div>
          <div className="founder-orbit founder-orbit-one"/><div className="founder-orbit founder-orbit-two"/>
          <span className="founder-caption">THE PERSON BEHIND THE VISION</span>
        </div>
        <div className="founder-copy">
          <div className="section-kicker">A NOTE FROM THE FOUNDER</div>
          <h2>Built on curiosity.<br/><span className="gradient-text">Driven by possibility.</span></h2>
          <p>I'm Aditya Jha, founder of DigiMaDe Media. I believe every business has the potential to build a powerful digital identity—but potential needs the right creativity, strategy and execution to become reality.</p>
          <p>I started DigiMaDe with one mission: to bring design, marketing and technology together under one roof, helping businesses communicate better, connect with the right audience and grow with confidence.</p>
          <p>We don't believe in one-size-fits-all solutions. We believe in understanding the business first, building the right strategy and creating work that moves it forward.</p>
          <div className="founder-signoff"><b>Aditya Jha</b><span>FOUNDER, DIGIMADE MEDIA</span></div>
        </div>
      </section>

      <section className="services-section section-shell" id="services">
        <div className="section-head"><div><div className="section-kicker">02 / WHAT WE DO</div><h2>One partner.<br/><span className="muted-heading">More ways to grow.</span></h2></div><p>From the first impression to the next conversion, we connect the pieces that help your business move forward.</p></div>
        <div className="service-grid">
          {services.map((s, i) => { const Icon = s.icon; return <motion.article className="service-card glass" key={s.number} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={fadeUp} transition={{ delay: i * .06 }}>
            <div className="card-top"><span>{s.number}</span><Icon size={23}/></div><h3>{s.title}</h3><p>{s.desc}</p><div className="tag-row">{s.tags.map(t => <span key={t}>{t}</span>)}</div><button type="button" aria-label={`Learn more about ${s.title}`} className="card-arrow" onClick={() => setSelectedService(s)}><ArrowUpRight size={19}/></button>
          </motion.article>})}
        </div>
      </section>

      <section className="work-section section-shell" id="work">
        <div className="section-kicker">03 / SELECTED DIRECTIONS</div>
        <div className="work-head"><h2>Make the first<br/><span className="gradient-text">impression count.</span></h2><p>A glimpse of the kind of brand experiences we love creating. Replace these concept panels with approved client projects as the portfolio grows.</p></div>
        <div className="work-grid">
          <div className="work-tile work-large"><div className="tile-visual visual-brand"><div className="visual-orbit"/><span className="visual-word">FORM<span> / </span>FUNCTION</span><div className="visual-stamp">BRAND<br/>SYSTEM</div></div><div className="tile-meta"><span><b>Brand worlds</b><small>Identity / Art direction</small></span><span>CONCEPT 01 ↗</span></div></div>
          <div className="work-tile"><div className="tile-visual visual-social"><div className="social-window"><span>THE DAILY EDIT</span><b>Make<br/>some<br/><i>noise.</i></b><small>CONTENT THAT CONNECTS</small></div></div><div className="tile-meta"><span><b>Social stories</b><small>Content / Campaigns</small></span><span>CONCEPT 02 ↗</span></div></div>
          <div className="work-tile"><div className="tile-visual visual-web"><div className="web-window"><div/><div/><div/><b>Build a<br/>better<br/>presence.</b></div></div><div className="tile-meta"><span><b>Digital experiences</b><small>Web / Conversion</small></span><span>CONCEPT 03 ↗</span></div></div>
        </div>
      </section>

      <section className="process-section section-shell" id="process">
        <div className="section-head"><div><div className="section-kicker">04 / HOW WE WORK</div><h2>Clear thinking.<br/><span className="muted-heading">Thoughtful doing.</span></h2></div><p>Good work is a process. We keep it collaborative, transparent and focused on what matters.</p></div>
        <div className="process-list">{process.map(([n, title, desc]) => <div className="process-item" key={n}><span className="process-number">{n}</span><h3>{title}</h3><p>{desc}</p><MoveUpRight className="process-arrow" size={19}/></div>)}</div>
      </section>

      <section className="cta-section section-shell">
        <div className="cta-panel">
          <div className="cta-glow"/><div className="section-kicker">HAVE A GOOD IDEA?</div>
          <h2>Your next big move<br/>starts <span>right here.</span></h2>
          <p>Tell us what you're building. We'll bring curiosity, clarity and creative energy to the conversation.</p>
          <a className="button button-light" href="#contact">Start a conversation <ArrowUpRight size={17}/></a>
          <div className="cta-orb"/>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <div className="contact-copy"><div className="section-kicker">05 / LET'S TALK</div><h2>Have a project<br/>in <span className="gradient-text">mind?</span></h2><p>Share a little about your business and what you'd like to achieve. We'll take it from there.</p>
          <div className="contact-detail"><span className="detail-icon"><Send size={17}/></span><span><small>EMAIL US</small><b>digimademedia@gmail.com</b></span></div>
          <div className="contact-detail"><span className="detail-icon"><Globe2 size={17}/></span><span><small>CALL / WHATSAPP</small><b>+91 79090 98386</b></span></div>
        </div>
        <form className="contact-form glass" onSubmit={submitEnquiry}>
          {submitted ? <div className="success-state"><div className="success-icon"><Check size={28}/></div><h3>Thanks for reaching out.</h3><p>Your email app should open with your enquiry ready to send. We look forward to hearing from you.</p><button type="button" className="text-link" onClick={() => setSubmitted(false)}>Send another enquiry</button></div> : <>
            <div className="form-heading"><h3>Tell us about it.</h3><span>WE'LL BE IN TOUCH</span></div>
            <div className="form-row"><label>Your name<input required name="name" value={form.name} onChange={update} placeholder="e.g. Alex Morgan"/></label><label>Business name<input name="business" value={form.business} onChange={update} placeholder="Your brand or company"/></label></div>
            <div className="form-row"><label>Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@company.com"/></label><label>WhatsApp number<input name="phone" value={form.phone} onChange={update} placeholder="+91..."/></label></div>
            <div className="form-row"><label>What do you need?<select name="service" value={form.service} onChange={update}><option value="">Choose a service</option>{services.map(s => <option key={s.number}>{s.title}</option>)}<option>Something else</option></select></label><label>Estimated budget<select name="budget" value={form.budget} onChange={update}><option value="">Select a range</option><option>Under ₹10,000</option><option>₹10,000–₹25,000</option><option>₹25,000–₹50,000</option><option>₹50,000+</option><option>Not sure yet</option></select></label></div>
            <label className="full-label">A little about your project<textarea required name="message" value={form.message} onChange={update} placeholder="What are you looking to achieve?" rows={4}/></label>
            <button className="button button-primary submit-button" type="submit">Send my enquiry <ArrowUpRight size={17}/></button>
            <small className="form-note">This prototype opens your email app to send the enquiry. A secure backend connection is needed for automatic submission.</small>
          </>}
        </form>
      </section>


      {selectedService && <div className="service-modal-backdrop" role="presentation" onClick={() => setSelectedService(null)}>
        <motion.section className="service-modal glass" role="dialog" aria-modal="true" aria-labelledby="service-modal-title" initial={{ opacity: 0, y: 22, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} onClick={e => e.stopPropagation()}>
          <button className="modal-close" type="button" aria-label="Close service details" onClick={() => setSelectedService(null)}><X size={20}/></button>
          <div className="section-kicker">SERVICE DETAILS / {selectedService.number}</div>
          <h2 id="service-modal-title">{selectedService.title}</h2>
          <p className="modal-intro">{selectedService.detail}</p>
          <h3>What we can help with</h3>
          <ul className="modal-deliverables">{selectedService.deliverables.map(item => <li key={item}><Check size={16}/>{item}</li>)}</ul>
          <div className="modal-actions"><a className="button button-primary" href={`mailto:digimademedia@gmail.com?subject=${encodeURIComponent("Enquiry — " + selectedService.title)}`} onClick={() => setSelectedService(null)}>Discuss this service <ArrowUpRight size={17}/></a><button className="text-link" onClick={() => setSelectedService(null)}>Close</button></div>
        </motion.section>
      </div>}

      <footer className="footer section-shell">
        <div className="footer-main"><a className="brand" href="#home"><span className="brand-mark"><img src="/digimade-icon.png" alt="" /></span><span className="brand-copy">DigiMaDe <small>MEDIA</small></span></a><p>Creativity. Marketing.<br/>Digital growth.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} DigiMaDe Media. All rights reserved.</span><span>GSTIN: 10CBYPJ3030N1ZE</span></div>
      </footer>
    </main>
  );
}