"use client";
import { useState } from "react";
import { ArrowRight, ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";

const categories = [
  ["Textile Collections", "Edit this category when verified", "COLLECTIONS"],
  ["Custom Manufacturing", "Made-to-order solutions for your brief", "CUSTOM"],
  ["Private Label", "Build a collection with your own identity", "PRIVATE LABEL"],
];
const capabilities = ["Made-to-order production", "MOQ from 10 pieces", "Custom development", "Worldwide wholesale enquiries"];

export default function Home() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <div className="announcement">For global wholesale buyers · Made-to-order enquiries welcome <a href="#contact">Speak with our team <ArrowRight size={14}/></a></div>
    <header className="header">
      <a className="brand" href="#main" aria-label="Gulab Textile home"><span>GULAB</span><i>Textile</i></a>
      <nav className="nav" aria-label="Primary navigation"><a href="#about">About us</a><a href="#collections">Collections</a><a href="#manufacturing">Manufacturing</a><a href="#wholesale">Wholesale & export</a><a href="#contact">Contact</a></nav>
      <div className="tools"><button aria-label="Search"><Search size={19}/></button><button className="basket" aria-label={`Quotation basket, ${count} products`}><ShoppingBag size={19}/><b>{count}</b></button><select aria-label="Preferred quotation currency" defaultValue="USD"><option>USD</option><option>INR</option><option>EUR</option><option>GBP</option><option>AED</option></select><a className="button compact" href="#quote">Request a quote</a><button className="mobile-menu" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button></div>
    </header>
    {open && <nav className="drawer" aria-label="Mobile navigation"><a href="#about">About us</a><a href="#collections">Collections</a><a href="#manufacturing">Manufacturing</a><a href="#wholesale">Wholesale & export</a><a href="#contact">Contact</a></nav>}
    <main id="main">
      <section className="hero"><div className="hero-art" aria-label="Editable hero product photography placeholder" role="img"><span>ORIGINAL PRODUCT PHOTOGRAPHY<br/>TO BE ADDED</span></div><div className="hero-copy"><p className="eyebrow">PREMIUM TEXTILE MANUFACTURER & EXPORTER</p><h1>Crafted in India.<br/><em>Made for the World.</em></h1><p className="lede">Discover premium textile collections, authentic craftsmanship and customized manufacturing solutions for global brands and wholesale buyers.</p><div className="actions"><a className="button" href="#collections">Explore collections <ArrowRight size={17}/></a><a className="text-link" href="#quote">Request a quote <ArrowRight size={17}/></a></div></div></section>
      <section id="collections" className="section"><div className="section-head"><div><p className="eyebrow">DISCOVER OUR OFFERING</p><h2>Designed for distinctive<br/><em>global brands.</em></h2></div><a className="text-link" href="#quote">View all collections <ArrowRight size={17}/></a></div><div className="category-grid">{categories.map(([title, copy, tag], i)=><article className={`category c${i}`} key={title}><div className="category-image"><span>{tag}</span></div><h3>{title}</h3><p>{copy}</p><a href="#quote" aria-label={`Explore ${title}`}>Explore <ArrowRight size={16}/></a></article>)}</div></section>
      <section id="about" className="story"><div className="story-image"><span>FACTORY / TEAM IMAGE<br/>TO BE ADDED</span></div><div className="story-copy"><p className="eyebrow">THE GULAB TEXTILE APPROACH</p><h2>Craft meets<br/><em>considered production.</em></h2><p>Gulab Textile brings together authentic Indian textile craftsmanship, contemporary design and direct manufacturing for discerning business buyers worldwide.</p><p className="notice">Company history, factory details and credentials are intentionally unpublished until confirmed.</p><a className="text-link" href="#contact">About Gulab Textile <ArrowRight size={17}/></a></div></section>
      <section id="manufacturing" className="dark section"><p className="eyebrow">MANUFACTURING CAPABILITIES</p><h2>From an initial idea<br/>to a finished textile.</h2><div className="capabilities">{capabilities.map((item,i)=><div key={item}><b>0{i+1}</b><span>{item}</span></div>)}</div><a className="button light" href="#quote">Discuss custom requirements <ArrowRight size={17}/></a></section>
      <section id="wholesale" className="section wholesale"><p className="eyebrow">WHOLESALE & EXPORT</p><h2>Your textile partner<br/><em>for global business.</em></h2><p className="lede">Browse the catalogue, share your requirements and receive a tailored quotation in your preferred currency. Prices are available on enquiry only.</p><div className="process">{["Explore products","Submit an enquiry","Confirm requirements","Manufacturing & dispatch"].map((x,i)=><div key={x}><b>0{i+1}</b><span>{x}</span></div>)}</div></section>
      <section id="quote" className="quote"><div><p className="eyebrow">START A CONVERSATION</p><h2>Tell us what you’re<br/><em>looking for.</em></h2><p>For products, samples, private label or custom manufacturing.</p></div><form onSubmit={(e)=>{e.preventDefault(); alert("Thank you. Configure Supabase and email delivery to receive enquiries.")}}><label>Full name<input required autoComplete="name" placeholder="Your name"/></label><label>Business email<input required type="email" autoComplete="email" placeholder="name@company.com"/></label><label>Company name<input autoComplete="organization" placeholder="Your company"/></label><label>Message<textarea required placeholder="Tell us about products, quantity and requirements" rows={4}/></label><label className="consent"><input required type="checkbox"/> I consent to Gulab Textile contacting me about this enquiry.</label><button className="button" type="submit">Send enquiry <ArrowRight size={17}/></button></form></section>
    </main>
    <footer id="contact"><div className="brand"><span>GULAB</span><i>Textile</i></div><p>Premium Textile Manufacturer & Exporter<br/>Crafted in India. Made for the World.</p><div><a href="https://wa.me/919351291471">WhatsApp +91 9351291471</a><a href="mailto:info.gulabtextile@gmail.com">info.gulabtextile@gmail.com</a><a href="https://www.instagram.com/gulabtextile/" target="_blank">Instagram @gulabtextile</a></div><small>© {new Date().getFullYear()} Gulab Textile. All rights reserved.</small></footer>
    <a className="whatsapp" href="https://wa.me/919351291471?text=Hello%20Gulab%20Textile%2C%20I%20am%20interested%20in%20your%20wholesale%20textile%20collections." aria-label="Enquire on WhatsApp">WA</a>
  </>;
}

