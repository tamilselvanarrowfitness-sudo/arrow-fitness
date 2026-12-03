import { Link, useLocation } from "wouter";
import { ArrowUpRight, Instagram, Menu, ShoppingBag, X, Youtube } from "lucide-react";
import { useState } from "react";
import { BRAND } from "../data/site";
import { useArrow } from "../contexts/ArrowContext";

export function ArrowLogo({ compact = false }: { compact?: boolean }) {
  return <Link href="/" className={`brand-lockup ${compact ? "brand-compact" : ""}`} aria-label="ARROW FITNESS home">
    <svg viewBox="0 0 42 42" className="brand-mark" role="img" aria-label="Arrow Fitness mark">
      <path d="M4 25.5h17.2L10.6 36l8 2 16.7-17L18.6 2l-8 2 10.8 11.5H4z" fill="currentColor" />
      <path d="M4 19h20" fill="none" stroke="#17191a" strokeWidth="4" />
    </svg>
    {!compact && <span className="brand-type"><strong>ARROW</strong><small>FITNESS</small></span>}
  </Link>;
}

const navItems = [
  ["/", "home"], ["/about", "about"], ["/trainers", "trainers"], ["/membership", "plans"], ["/store", "store"], ["/gallery", "gallery"], ["/contact", "contact"],
] as const;

export function SiteHeader() {
  const { t, language, setLanguage, cart } = useArrow();
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  return <header className="site-header">
    <div className="topline"><span><i className="live-dot" /> {t("location")}</span><span>Move forward. One session at a time.</span><a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13} /></a></div>
    <div className="nav-wrap">
      <ArrowLogo />
      <nav className={open ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
        {navItems.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)} className={location === href ? "active" : ""}>{t(label)}</Link>)}
        <Link href="/login" className="mobile-login" onClick={() => setOpen(false)}>{t("member")}</Link>
      </nav>
      <div className="nav-actions">
        <button className="lang-switch" onClick={() => setLanguage(language === "en" ? "ta" : "en")} aria-label="Switch language"><span className={language === "en" ? "selected" : ""}>EN</span><b>/</b><span className={language === "ta" ? "selected" : ""}>தமிழ்</span></button>
        <Link href="/cart" className="cart-link" aria-label={`${t("cart")}, ${totalItems} items`}><ShoppingBag size={18} /><span>{totalItems}</span></Link>
        <Link href="/login" className="nav-login">{t("member")}</Link>
        <Link href="/membership" className="button button-primary nav-join">{t("join")} <ArrowUpRight size={16} /></Link>
      </div>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>;
}

export function SiteFooter() {
  const { t } = useArrow();
  return <footer className="site-footer">
    <div className="footer-top"><div><ArrowLogo /><p>{t("footerLine")}</p><span className="footer-address">{BRAND.address}</span></div>
      <div><h4>Explore</h4><div className="footer-links"><Link href="/about">{t("about")}</Link><Link href="/trainers">{t("trainers")}</Link><Link href="/membership">{t("plans")}</Link><Link href="/store">{t("store")}</Link></div></div>
      <div><h4>Find us</h4><div className="footer-links"><Link href="/contact">{t("contact")}</Link><a href={BRAND.mapUrl} target="_blank" rel="noreferrer">Google Maps <ArrowUpRight size={14} /></a><a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14} /></a></div></div>
      <div><h4>Follow the work</h4><div className="social-links"><a href={BRAND.social.instagram} aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram /></a><a href={BRAND.social.facebook} aria-label="Facebook" target="_blank" rel="noreferrer">f</a><a href={BRAND.social.youtube} aria-label="YouTube" target="_blank" rel="noreferrer"><Youtube /></a></div><small className="placeholder-note">Owner: update social links before launch.</small></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} ARROW FITNESS</span><span>Aalakkudi Road, Vallam · Tamil Nadu 613403</span><Link href="/admin">Owner sign-in <ArrowUpRight size={13} /></Link></div>
  </footer>;
}

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return <><SiteHeader />{children}<SiteFooter /></>;
}
