import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import reference from "../data/reference.json";
import { supabase } from "../lib/supabase.js";

export const navItems = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/classes", "Classes"],
  ["/study-materials", "Study Materials"],
  ["/results", "Results"],
  ["/reviews", "Reviews"],
  ["/gallery", "Gallery"],
  ["/contact", "Contact"],
];
export const whatsapp = "https://wa.me/919912342261";
export const directions = reference.location.directionsUrl;

export function ExternalLink({ children, ...props }) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

function ThemeSwitcher({ theme }) {
  const next = theme.active === "dark" ? "light" : "dark";
  return (
    <div className="site-theme-switcher" role="group" aria-label="Site appearance">
      <button
        type="button"
        className="site-theme-mode"
        aria-label={`Switch to ${next} mode`}
        title={`Switch to ${next} mode`}
        onClick={() => theme.choose(next)}
      >
        <span aria-hidden="true">{theme.active === "dark" ? "☾" : "☀"}</span>
        {theme.active === "dark" ? "Dark" : "Light"}
      </button>
      <button
        type="button"
        className="site-theme-auto"
        aria-pressed={theme.preference === "auto"}
        title="Follow device appearance"
        onClick={() => theme.choose("auto")}
      >
        Auto
      </button>
    </div>
  );
}

export function Header({ onEnquire, theme }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);
  useEffect(() => setOpen(false), [location]);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="top">
        Helping students learn with confidence since 2013{" "}
        <a href="tel:+919912342261">Call: 9912342261</a>
      </div>
      <header
        className="site-header"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
            menuRef.current?.focus();
          }
        }}
      >
        <Link className="logo" to="/" aria-label="Inspire home">
          <img
            src="/assets/inspire-logo.png"
            alt="Inspire Educational Institutions — Learn to Lead, Since 2013"
            width="170"
            height="46"
          />
        </Link>
        <nav
          id="primary-nav"
          aria-label="Primary navigation"
          className={open ? "open" : ""}
        >
          {navItems.map(([path, label]) => (
            <NavLink key={path} to={path} end>
              {label}
            </NavLink>
          ))}
          <button
            className="mobile-enquire button orange"
            onClick={() => {
              setOpen(false);
              onEnquire();
            }}
          >
            Enquire
          </button>
        </nav>
        <ThemeSwitcher theme={theme} />
        <button className="navcta" onClick={onEnquire}>
          Enquire
        </button>
        <button
          id="menu"
          ref={menuRef}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="primary-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "×" : "☰"}
        </button>
      </header>
    </>
  );
}

export function Footer({ onEnquire, showContactControls = true }) {
  return (
    <>
      <footer>
        <div className="wrap footergrid">
          <div>
            <Link className="logo footer-logo" to="/">
              <img
                src="/assets/inspire-logo.png"
                alt="Inspire Educational Institutions"
              />
            </Link>
            <p>
              Personal attention. Stronger concepts.
              <br />
              Confident learners.
            </p>
            <p>Since 2013 · East Marredpally, Secunderabad.</p>
          </div>
          <div>
            <b>Explore</b>
            {navItems.slice(1).map(([path, label]) => (
              <Link key={path} to={path}>
                {label}
              </Link>
            ))}
            <Link to="/faq">Frequently asked questions</Link>
            <Link to="/admin">Admin sign in</Link>
          </div>
          <div>
            <b>Contact</b>
            <a href="tel:+919912342261">+91 99123 42261</a>
            <a href="tel:+919912342265">+91 99123 42265</a>
            <ExternalLink href={whatsapp}>WhatsApp</ExternalLink>
            <ExternalLink href={directions}>Get directions</ExternalLink>
          </div>
        </div>
        <div className="wrap footbottom">
          © {new Date().getFullYear()} Inspire Educational Institutions{" "}
          <span>Learn to Lead · Since 2013</span>
        </div>
      </footer>
      {showContactControls && <>
        <ExternalLink
          className="whatsapp-float"
          href={whatsapp}
          aria-label="Chat with Inspire on WhatsApp"
        >
          <img src="/assets/whatsapp.svg" width="30" height="30" alt="" />
        </ExternalLink>
        <div className="mobilebar">
          <a href="tel:+919912342261">Call</a>
          <ExternalLink href={whatsapp}>WhatsApp</ExternalLink>
          <button onClick={onEnquire}>Enquire</button>
        </div>
      </>}
    </>
  );
}

export function PageHero({ title, intro, label }) {
  return (
    <section className="section page-hero">
      <div className="wrap">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{label || title}</span>
        </div>
        <div className="kicker">
          INSPIRE EDUCATIONAL INSTITUTIONS · LEARN TO LEAD
        </div>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
    </section>
  );
}

export function SectionHeading({ kicker, title, children }) {
  return (
    <div className="sectiontop">
      <div>
        {kicker && <div className="kicker">{kicker}</div>}
        <h2>{title}</h2>
      </div>
      {children && <p>{children}</p>}
    </div>
  );
}

export function CTA({ onEnquire }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="cta">
          <div className="kicker">LET’S CONNECT</div>
          <h2>
            A little guidance.
            <br />
            <em>A lot of possibility.</em>
          </h2>
          <p>
            Tell us your child’s class, board, and subjects. Let’s find the
            right next step together.
          </p>
          <div className="actions">
            <button className="button orange" onClick={onEnquire}>
              Enquire about a demo
            </button>
            <a className="button ghost" href="tel:+919912342261">
              Call us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Dialog({
  children,
  onClose,
  title,
  className = "",
  onKeyDown,
}) {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const previous = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    const element = ref.current;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = oldOverflow;
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`react-dialog ${className}`}
      aria-label={title}
      onKeyDown={onKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        closeRef.current();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeRef.current();
      }}
    >
      <button
        className="close"
        autoFocus
        onClick={onClose}
        aria-label={`Close ${title}`}
      >
        ×
      </button>
      {children}
    </dialog>
  );
}

export function EnquiryForm({ initial = {}, onSuccess, source = "contact" }) {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const [handoff, setHandoff] = useState("");
  async function submit(event) {
    event.preventDefault();
    setPending(true);
    setStatus("");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const url = `${whatsapp}?text=${encodeURIComponent(`Hello Inspire, I would like to enquire about tuition.\nParent: ${data.parentName}\nPhone: ${data.phone}\nClass: ${data.studentClass}\nSubject: ${data.subject}\nPreferred time: ${data.preferredTime}`)}`;
    setHandoff(url);
    try {
      let saved = false;
      if (supabase) {
        const { error } = await supabase.from("site_leads").insert({
          parent_name: data.parentName.trim(),
          phone: data.phone.trim(),
          student_class: data.studentClass,
          subject: data.subject,
          preferred_time: data.preferredTime,
          source,
        });
        if (error) throw error;
        saved = true;
      } else if (import.meta.env.VITE_LEAD_ENDPOINT) {
        const endpoint = import.meta.env.VITE_LEAD_ENDPOINT;
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
          signal: AbortSignal.timeout(15000),
        });
        if (!response.ok || (await response.json()).status !== "success")
          throw new Error("save");
        saved = true;
      }
      if (saved) {
        try {
          localStorage.setItem("inspire_lead_saved", "yes");
        } catch {
          /* Storage may be disabled. */
        }
        setStatus(
          "Your enquiry has been saved. You can also contact us on WhatsApp.",
        );
        onSuccess?.();
      } else {
        window.open(url, "_blank", "noopener,noreferrer");
        setStatus(
          "Continue in WhatsApp and press Send to deliver your enquiry.",
        );
      }
    } catch {
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus(
        "We couldn’t save your enquiry. Continue in WhatsApp and press Send, or call +91 99123 42261.",
      );
    } finally {
      setPending(false);
    }
  }
  return (
    <form className="enquiry-form" onSubmit={submit}>
      <label>
        Parent’s name
        <input
          name="parentName"
          autoComplete="name"
          placeholder="Your name"
          maxLength={80}
          required
        />
      </label>
      <label>
        Phone number
        <input
          name="phone"
          type="tel"
          autoComplete="tel-national"
          inputMode="numeric"
          placeholder="10-digit mobile number"
          pattern="[6-9][0-9]{9}"
          title="10 digits, starting with 6, 7, 8, or 9"
          required
        />
      </label>
      <div className="two">
        <label>
          Student’s class
          <select
            name="studentClass"
            defaultValue={initial.studentClass || ""}
            required
          >
            <option value="">Select class</option>
            {[
              "Classes 1–2 (enquire)",
              ...Array.from({ length: 8 }, (_, i) => `Class ${i + 3}`),
              "Inter 1st year",
              "Inter 2nd year",
              "Other",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Subject
          <select name="subject" defaultValue={initial.subject || ""} required>
            <option value="">Select subject</option>
            {[
              "All Subjects",
              "Mathematics",
              "Science",
              "English",
              "Physics",
              "Chemistry",
              "Biology",
              "Social Studies",
              "Telugu",
              "Hindi",
              "MPC",
              "BiPC",
              "MEC",
              "CEC",
              "Other",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Preferred time
        <select name="preferredTime" required defaultValue="">
          <option value="">Select time</option>
          <option>5:30 PM – 7:30 PM</option>
          <option>6:00 PM – 8:30 PM</option>
          <option>Morning (enquire)</option>
          <option>Call to discuss</option>
        </select>
      </label>
      <button type="submit" className="button orange submit" disabled={pending}>
        {pending ? "Sending…" : "Send enquiry"}
      </button>
      <p role="status">{status}</p>
      {handoff && (
        <ExternalLink className="button outline" href={handoff}>
          Continue on WhatsApp
        </ExternalLink>
      )}
      <small>
        By submitting, you agree to be contacted about this tuition enquiry.
        Batch availability will be confirmed by the centre.
      </small>
    </form>
  );
}

export function EnquiryDialog({ onClose, initial }) {
  return (
    <Dialog
      title="tuition enquiry"
      onClose={onClose}
      className="enquiry-dialog"
    >
      <div className="dialog-side">
        <div className="kicker">INSPIRE EDUCATIONAL INSTITUTIONS</div>
        <h2>
          A little guidance.
          <br />
          <em>A lot of possibility.</em>
        </h2>
        <p>Share a few details so we can discuss your child’s tuition needs.</p>
        <small>Since 2013 · East Marredpally</small>
      </div>
      <div className="dialog-main">
        <div className="kicker">LET’S GET STARTED</div>
        <h2>Enquire about a demo</h2>
        <p>Just a few details. No account needed.</p>
        <EnquiryForm initial={initial} source="dialog" />
      </div>
    </Dialog>
  );
}

export function FilterButtons({ label, options, value, onChange }) {
  return (
    <div className="filter-buttons" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function FAQItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <details
      open={open}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setOpen(false);
      }}
    >
      <summary onClick={(event) => {
        event.preventDefault();
        setOpen((current) => !current);
      }}>{item.question}</summary>
      <p>{item.answer}</p>
      {item.id === "faq-5" && (
        <Link className="textbtn" to="/classes#schedule">
          View batch timings
        </Link>
      )}
    </details>
  );
}

export function FAQ({ items = reference.faqs, extraFaqs = [] }) {
  const allItems = [
    ...items,
    ...extraFaqs.map((row) => ({ id: row.id, question: row.title, answer: row.description })),
  ];
  return (
    <section className="section cream" id="faq">
      <div className="wrap split faq">
        <div>
          <div className="kicker">YOUR QUESTIONS, ANSWERED</div>
          <h2>
            Before you
            <br />
            <em>get started.</em>
          </h2>
          <p>Classes, teaching, fees, and the everyday details.</p>
        </div>
        <div>
          {allItems.map((item) => <FAQItem key={item.id} item={item} />)}
        </div>
      </div>
    </section>
  );
}
