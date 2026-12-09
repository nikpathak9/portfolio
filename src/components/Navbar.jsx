import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Navbar({ items, profile, contact }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const panelRef = useRef(null);
  const buttonRef = useRef(null);
  const pendingNavigation = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (document.body.style.position === "fixed") return;
      setIsScrolled(window.scrollY > 48);
      let active = "";
      const marker = Math.min(200, window.innerHeight * 0.3);
      items.forEach((item) => {
        const section = document.getElementById(item.href.slice(1));
        if (section && section.getBoundingClientRect().top <= marker) active = item.href;
      });
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
        active = items.at(-1)?.href || active;
      }
      setActiveSection(active);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const onResize = () => {
      if (window.innerWidth > 809) setIsOpen(false);
      scheduleUpdate();
    };
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", onResize);
    };
  }, [items]);

  // Lock the page behind the overlay, restore the exact scroll position after.
  useEffect(() => {
    if (!isOpen) return undefined;
    const y = window.scrollY;
    const { style } = document.body;
    const prev = { position: style.position, top: style.top, width: style.width };
    style.position = "fixed";
    style.top = `-${y}px`;
    style.width = "100%";
    panelRef.current?.querySelector("a")?.focus({ preventScroll: true });

    const onKey = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
      // Simple focus trap so tabbing can't wander behind the overlay.
      if (event.key === "Tab" && panelRef.current) {
        const focusable = [buttonRef.current, ...panelRef.current.querySelectorAll("a, button")].filter(Boolean);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      style.position = prev.position;
      style.top = prev.top;
      style.width = prev.width;
      window.scrollTo(0, y);
      const target = pendingNavigation.current;
      if (target) {
        pendingNavigation.current = null;
        window.requestAnimationFrame(() => {
          window.history.pushState(null, "", target);
          document.getElementById(target.slice(1))?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "start",
          });
        });
      }
    };
  }, [isOpen]);

  const social = (profile?.links || []).filter((link) => link.label !== "Email");

  const navigateFromMenu = (event, href) => {
    event.preventDefault();
    pendingNavigation.current = href;
    setIsOpen(false);
    buttonRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
      <nav className="nav" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label={`${profile.name} home`} onClick={(event) => { if (isOpen) navigateFromMenu(event, "#top"); }}>
          {profile.name}<span className="wordmark-dot" aria-hidden="true">.</span>
        </a>

        <button
          ref={buttonRef}
          className={`menu-button ${isOpen ? "is-open" : ""}`}
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="menu-bar" />
          <span className="menu-bar" />
        </button>

        <div className="nav-links">
          {items.map((item) => (
            <a key={item.href} href={item.href} className={activeSection === item.href ? "is-active" : ""} aria-current={activeSection === item.href ? "location" : undefined}>
              {item.label}
            </a>
          ))}
        </div>

      </nav>
      </header>

      {/* Keep the fixed menu outside the blurred navigation surface. */}
      {isOpen && <div className="mobile-menu-backdrop" aria-hidden="true" onClick={() => { setIsOpen(false); buttonRef.current?.focus(); }} />}
      <div
        id="mobile-menu"
        ref={panelRef}
        className={`mobile-menu ${isOpen ? "is-open" : ""}`}
        hidden={!isOpen}
        role="dialog"
        aria-modal={isOpen ? "true" : undefined}
        aria-label="Navigation menu"
      >
        <ul className="mobile-menu-list">
          {items.map((item, index) => (
            <li key={item.href} style={{ "--i": index }}>
              <a href={item.href} aria-current={activeSection === item.href ? "location" : undefined} onClick={(event) => navigateFromMenu(event, item.href)}>
                <span className="mobile-menu-index">0{index + 1}</span>
                <span className="mobile-menu-label">{item.label}</span>
                <ArrowUpRight className="mobile-menu-arrow" size={20} />
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-menu-foot" style={{ "--i": items.length }}>
          <a className="mobile-menu-mail" href={`mailto:${contact?.email}`}>
            {contact?.email}
          </a>
          <div className="mobile-menu-social">
            {social.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
            {profile?.resume ? (
              <a href={profile.resume} target="_blank" rel="noreferrer">
                Résumé
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}
