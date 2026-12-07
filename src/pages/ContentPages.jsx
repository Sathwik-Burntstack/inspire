import React from "react";
import { Link } from "react-router-dom";
import reference from "../data/reference.json";
import {
  CTA,
  EnquiryForm,
  ExternalLink,
  FAQ,
  PageHero,
  SectionHeading,
  directions,
  whatsapp,
} from "../components/Shared.jsx";

export function About({ onEnquire, faqs = [] }) {
  const ids = [
    "personal-attention",
    "learning-environment",
    "subject-wise-teaching",
    "chapter-tests",
    "practice",
    "exam-preparation",
  ];
  return (
    <>
      <PageHero
        title="About Us"
        label="About Us"
        intro="Get to know Inspire’s teaching approach and the support students receive in East Marredpally."
      />
      <section className="section">
        <div className="wrap split">
          <figure className="about-photo">
            <img
              src="/assets/inspire-study-session.jpg"
              alt={reference.teacher.photoAlt}
            />
            <figcaption>
              Study session at Inspire Educational Institutions
            </figcaption>
          </figure>
          <div>
            <div className="kicker">ABOUT THE TEACHER</div>
            <h2>
              A better way
              <br />
              <em>to learn.</em>
            </h2>
            <p>{reference.teacher.philosophy}</p>
            <p>Speak with Inspire about your child’s learning needs and the right class or batch.</p>
            <a className="button outline" href="tel:+919912342261" aria-label="Call Inspire">☎ Call Inspire</a>
            <ul className="check-list">
              {reference.teacher.approachPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <button className="button orange" onClick={onEnquire}>
              Meet us at a demo
            </button>
          </div>
        </div>
      </section>
      <section className="section cream" id="why-us">
        <div className="wrap">
          <SectionHeading
            kicker="WHY CHOOSE INSPIRE"
            title={
              <>
                Personal attention.
                <br />
                <em>Steady progress.</em>
              </>
            }
          >
            A calm learning environment, clear explanations, and consistent
            practice support every stage of the learning journey.
          </SectionHeading>
          <div className="features">
            {reference.whyChoose.map((item, index) => (
              <article key={item.title} id={ids[index]}>
                <i aria-hidden="true">
                  {["◉", "◇", "✦", "▤", "◎", "⌖"][index]}
                </i>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHeading
            kicker="OUR APPROACH"
            title={
              <>
                Small steps.
                <br />
                <em>Stronger understanding.</em>
              </>
            }
          />
          <div className="steps">
            {[
              [
                "Understand",
                "Start with the student’s class, board, current lessons, and areas of difficulty.",
              ],
              [
                "Explain",
                "Build the fundamentals through patient, step-by-step teaching.",
              ],
              [
                "Practice",
                "Apply concepts through textbook exercises, homework, and revision.",
              ],
              [
                "Review",
                "Use chapter tests and parent conversations to guide the next steps.",
              ],
            ].map(([title, description], i) => (
              <article key={title}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FAQ extraFaqs={faqs} />
      <CTA onEnquire={onEnquire} />
    </>
  );
}

export function Boards() {
  return (
    <div className="boards board-strip">
      <h3>Boards & programmes</h3>
      <div className="board-tiles">
        {[
          ["cbse.png", "CBSE", "Central Board"],
          ["icse.png", "ICSE", "CISCE"],
          ["telangana-inter.png", "Telangana SSC", "State board"],
          ["cambridge.svg", "Cambridge", "International"],
          ["ib.svg", "IB", "International Baccalaureate"],
        ].map(([src, title, subtitle]) => (
          <div className="board-tile" key={title}>
            <div className="board-mark">
              <img
                src={`/assets/boards/${src}`}
                alt={`${title} emblem`}
                loading="lazy"
                width="120"
                height="90"
              />
            </div>
            <strong>{title}</strong>
            <span>{subtitle}</span>
          </div>
        ))}
      </div>
      <p className="board-note">
        Find your board and ask about the classes offered. <a href="/assets/boards/SOURCES.txt">Logo credits</a>
      </p>
    </div>
  );
}

export function Classes({ onEnquire }) {
  const offerings = [
    { id: "primary-tuition", title: "Primary School Tuition", subtitle: "Classes 3–5", description: "Reading, writing, arithmetic, and steady support across core subjects." },
    { id: "middle-high-tuition", title: "Middle & High School Tuition", subtitle: "Classes 6–10", description: "Clear concepts, subject practice, chapter tests, and exam preparation." },
    {
      id: "intermediate",
      title: "Intermediate Tuition",
      subtitle: "MPC · BiPC · CEC · MEC",
      description: "Stream-focused guidance and practice for Intermediate students.",
    },
  ];
  return (
    <>
      <PageHero
        label="Classes"
        title="Tuition Classes"
        intro="Support for Classes 3–10 and Intermediate, with clear batch timings and board information."
      />
      <section className="section cream">
        <div className="wrap">
          <SectionHeading
            kicker="OUR CLASSES"
            title={
              <>
                Learning support
                <br />
                <em>for every stage.</em>
              </>
            }
          >
            Small batches of up to 30 students, with attention to each learner.
          </SectionHeading>
          <div className="offering-grid class-offering-grid">
            {offerings.map((item) => (
              <article className="offering-card" id={item.id} key={item.id}>
                <div className="offering-icon" aria-hidden="true">▤</div>
                <div className="kicker">CLASS-WISE GUIDANCE</div>
                <h3>{item.title}</h3>
                {item.subtitle && <strong>{item.subtitle}</strong>}
                <p>{item.description}</p>
                <button
                  className="textbtn"
                  onClick={() => onEnquire({ subject: "All Subjects" })}
                >
                  Enquire about {item.title.toLowerCase()}
                </button>
              </article>
            ))}
          </div>
          <Boards />
        </div>
      </section>
      <section className="section" id="schedule">
        <div className="wrap">
          <SectionHeading
            kicker="BATCH TIMINGS & FEES"
            title={
              <>
                Find a time
                <br />
                <em>that fits.</em>
              </>
            }
          >
            Weekday and Saturday sessions for small batches of up to 30 students.
          </SectionHeading>
          <div className="table-scroll">
            <table>
              <caption>Batch timings</caption>
              <thead>
                <tr>
                  <th>Class / focus</th>
                  <th>Time</th>
                  <th>Days</th>
                  <th>Subjects</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">Primary · Classes 3–5</th><td>5:30–7:30 PM</td><td>Monday–Friday</td><td>Maths, Science, Social and languages</td></tr>
                <tr><th scope="row">Middle, High & Intermediate</th><td>6:00–8:30 PM</td><td>Monday–Friday</td><td>Maths, Science, Social and languages</td></tr>
                <tr><th scope="row">All batches</th><td>5:30–7:30 PM</td><td>Saturday</td><td>Languages</td></tr>
              </tbody>
            </table>
          </div>
          <div className="schedule-notes">
            <article className="detail-card">
              <h3>Weekly subject plan</h3>
              <p>Monday–Thursday: Maths, Science and Social. Friday: Maths and languages. Saturday: languages.</p>
              <button className="button orange" onClick={() => onEnquire()}>Book / enquire</button>
            </article>
            <article className="detail-card">
              <h3>Tuition fees</h3>
              <p>
                Fees depend on the class, subjects chosen, and batch format.
                Discuss your requirements with the centre for the current fee
                details.
              </p>
              <button className="button orange" onClick={() => onEnquire()}>
                Ask about fees & batches
              </button>
            </article>
          </div>
        </div>
      </section>
      <FAQ
        items={reference.faqs.filter((item) =>
          ["faq-2", "faq-3", "faq-4", "faq-5", "faq-6"].includes(item.id),
        )}
      />
      <CTA onEnquire={onEnquire} />
    </>
  );
}

export function ResultsSection({ preview = false, published = [] }) {
  return (
    <section className="section" id="results">
      <div className="wrap">
        <SectionHeading kicker="STUDENT ACHIEVEMENTS" title={<>Progress worth <em>celebrating.</em></>}>
          Achievements shared with permission by Inspire families.
        </SectionHeading>
        {published.length ? <div className="result-grid">
          {published.map((item) => <article className="result-card student-result" key={item.id}>
            <span className={`student-avatar student-avatar--${item.gender || "neutral"}`} role="img" aria-label={`${item.gender || "Student"} avatar`}><span /></span>
            <div><h3>{item.title}</h3><p>{item.description}</p></div>
          </article>)}
        </div> : <div className="empty-state"><h3>Student achievements are coming soon</h3><p>Inspire will share approved results here.</p></div>}
        {preview && <div className="centerbtn"><Link className="button outline" to="/results">View student achievements</Link></div>}
      </div>
    </section>
  );
}

export function Results({ onEnquire, published }) {
  return <>
    <PageHero title="Student Results" intro="Approved student achievements shared by Inspire." />
    <ResultsSection published={published} />
    <CTA onEnquire={onEnquire} />
  </>;
}
export function ContactDetails() {
  return (
    <div className="contactgrid">
      <div>
        <div className="kicker">VISIT US</div>
        <h3>East Marredpally, Secunderabad</h3>
        <p>
          31/B, Krupa Building, opposite HMWS Water Tank, behind Shenoy
          Hospital, East Marredpally, Secunderabad – 500026, Telangana.
        </p>
        <ExternalLink href={directions}>
          Get directions on Google Maps
        </ExternalLink>
      </div>
      <div>
        <div className="kicker">CALL OR WHATSAPP</div>
        <h3>
          <a href="tel:+919912342261">+91 99123 42261</a>
        </h3>
        <h3>
          <a href="tel:+919912342265">+91 99123 42265</a>
        </h3>
        <p>Ask about subjects, batches, fees, and a demo.</p>
        <ExternalLink href={whatsapp}>Chat on WhatsApp</ExternalLink>
      </div>
      <iframe
        title="Inspire Educational Institutions on Google Maps"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={reference.location.embedUrl}
      />
    </div>
  );
}

export function Contact({ onEnquire }) {
  return (
    <>
      <PageHero
        title="Contact Inspire"
        intro="Enquire about a demo or find directions to our tuition centre in East Marredpally, Secunderabad."
      />
      <section className="section">
        <div className="wrap contact-page-grid">
          <div>
            <div className="kicker">LET’S TALK ABOUT LEARNING</div>
            <h2>
              Your next chapter
              <br />
              <em>starts here.</em>
            </h2>
            <p>
              Tell us your child’s class, board, and subjects. We can discuss
              the right learning support, batch availability, and fees.
            </p>
            <div className="detail-card">
              <h3>What happens next?</h3>
              <ul className="check-list">
                <li>Share a few details in the enquiry form.</li>
                <li>We save your enquiry for the team to review.</li>
                <li>You can also continue the conversation on WhatsApp.</li>
                <li>
                  Speak with Inspire to confirm subjects, timings, and a demo.
                </li>
              </ul>
              <a href="tel:+919912342261" className="textbtn">
                Prefer a call? +91 99123 42261
              </a>
            </div>
          </div>
          <div className="contact-form-card" id="contact-enquiry">
            <h2>Enquire about tuition</h2>
            <p>No account needed. We’re here to help.</p>
            <EnquiryForm />
          </div>
        </div>
        <div className="wrap">
          <ContactDetails />
        </div>
      </section>
      <FAQ
        items={reference.faqs.filter((item) =>
          ["faq-1", "faq-7", "faq-8", "faq-9"].includes(item.id),
        )}
      />
    </>
  );
}


