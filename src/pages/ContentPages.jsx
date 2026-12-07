import React, { useState } from "react";
import { Link } from "react-router-dom";
import reference from "../data/reference.json";
import {
  CTA,
  EnquiryForm,
  ExternalLink,
  FAQ,
  FilterButtons,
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
            <p>
              Meet the teacher at a demo to learn more about their background
              and experience, and discuss your child’s learning needs.
            </p>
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
          ["telangana-inter.png", "Telangana", "State & Intermediate"],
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
        Ask about current support for your class and board. Cambridge and IB
        appear in Inspire’s promotional materials; availability must be
        confirmed. <a href="/assets/boards/SOURCES.txt">Logo credits</a>
      </p>
    </div>
  );
}

export function Classes({ onEnquire }) {
  const [filter, setFilter] = useState("All");
  const offerings = [
    ...reference.offerings,
    {
      id: "intermediate",
      category: "level",
      title: "Intermediate Tuition",
      subtitle: "Classes 11–12",
      description:
        "Subject-focused academic support for MPC, BiPC, MEC and CEC. Enquire about current streams and batches.",
      defaultSubjectOption: "All Subjects",
    },
  ];
  const rows = offerings.filter(
    (item) =>
      filter === "All" ||
      item.category === (filter === "By class" ? "level" : "subject"),
  );
  return (
    <>
      <PageHero
        label="Classes"
        title="Tuition Classes & Subjects"
        intro="Find class and subject options, then check batch examples, board support, and fee enquiries in one place."
      />
      <section className="section cream">
        <div className="wrap">
          <SectionHeading
            kicker="CLASSES & SUBJECTS"
            title={
              <>
                Learning support
                <br />
                <em>for every stage.</em>
              </>
            }
          >
            Find tuition by class level or choose a subject your child wants to
            strengthen.
          </SectionHeading>
          <FilterButtons
            label="Filter classes and subjects"
            options={["All", "By class", "By subject"]}
            value={filter}
            onChange={setFilter}
          />
          <div className="offering-grid">
            {rows.map((item) => (
              <article className="offering-card" id={item.id} key={item.id}>
                <div className="offering-icon" aria-hidden="true">
                  {item.category === "level" ? "▤" : "✦"}
                </div>
                <div className="kicker">
                  {item.category === "level"
                    ? "CLASS-WISE GUIDANCE"
                    : "SUBJECT-WISE GUIDANCE"}
                </div>
                <h3>{item.title}</h3>
                {item.subtitle && <strong>{item.subtitle}</strong>}
                <p>{item.description}</p>
                <button
                  className="textbtn"
                  onClick={() =>
                    onEnquire({ subject: item.defaultSubjectOption })
                  }
                >
                  Enquire about {item.title.toLowerCase()}
                </button>
              </article>
            ))}
          </div>
          <p className="source-note">
            School tuition covers Classes 3 to 10, alongside Intermediate
            support. Please enquire about availability for Classes 1 and 2.
          </p>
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
            Illustrative batch schedules. Call to confirm current batches,
            available seats, subjects, and fees.
          </SectionHeading>
          <div className="table-scroll">
            <table>
              <caption>
                Illustrative batch schedule — confirm before attending
              </caption>
              <thead>
                <tr>
                  <th>Class / focus</th>
                  <th>Example time</th>
                  <th>Days</th>
                  <th>Availability</th>
                </tr>
              </thead>
              <tbody>
                {reference.scheduleExamples.map((item) => (
                  <tr key={item.id}>
                    <th scope="row">{item.classGroup}</th>
                    <td>{item.timing}</td>
                    <td>{item.days}</td>
                    <td>Enquire to confirm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="schedule-notes">
            <article className="detail-card">
              <h3>Evening batches in our posters</h3>
              <p>
                5:30 PM – 7:30 PM and 6:00 PM – 8:30 PM appear in Inspire’s
                supplied promotional materials. Confirm which session fits your
                class and subjects.
              </p>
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
  const [subject, setSubject] = useState("All subjects");
  const rows = reference.resultsSamples.filter(
    (item) => subject === "All subjects" || item.subject === subject,
  );
  return (
    <section className="section" id="results">
      <div className="wrap">
        <SectionHeading
          kicker="STUDENT PROGRESS"
          title={
            <>
              Progress by subject.
              <br />
              <em>Every step matters.</em>
            </>
          }
        >
          Track how understanding develops through practice, feedback, and
          revision.
        </SectionHeading>
        {published.length > 0 && (
          <>
            <h3>Student achievements</h3>
            <div className="result-grid">
              {published.map((item) => (
                <article key={item.id} className="result-card">
                  {item.image_url && (
                    <img loading="lazy" src={item.image_url} alt={item.title} />
                  )}
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </>
        )}
        <div className="sample-notice">
          <strong>Illustrative progress examples</strong>
          <p>
            These fictional scores show how progress can be tracked. They are
            not actual student results or a promise of improvement.
          </p>
        </div>
        {!preview && (
          <FilterButtons
            label="Filter progress examples by subject"
            value={subject}
            onChange={setSubject}
            options={["All subjects", "Mathematics", "Science", "English"]}
          />
        )}
        <div className="result-grid">
          {rows.map((item) => (
            <article className="result-card" key={item.id}>
              <div className="result-heading">
                <div>
                  <h3>{item.studentLabel}</h3>
                  <p>{item.classLevel}</p>
                </div>
                <span className="improvement">{item.improvementLabel}</span>
              </div>
              <div className="score-pair">
                <div>
                  <span>Previous marks</span>
                  <strong>
                    {item.previousScore}
                    <small>/{item.maxScore}</small>
                  </strong>
                </div>
                <div>
                  <span>Improved marks</span>
                  <strong>
                    {item.improvedScore}
                    <small>/{item.maxScore}</small>
                  </strong>
                </div>
              </div>
              <meter
                min="0"
                max={item.maxScore}
                value={item.improvedScore}
                aria-label={`${item.subject} sample follow-up score`}
              />
              <p>{item.story}</p>
              <small className="sample-label">
                Sample data · Fictional example
              </small>
            </article>
          ))}
        </div>
        {preview && (
          <div className="centerbtn">
            <Link className="button outline" to="/results">
              View student progress
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function Results({ onEnquire, published }) {
  return (
    <>
      <PageHero
        title="Student Results"
        intro="Before-and-after marks can show progress over time and help identify which topics need further practice."
      />
      <ResultsSection published={published} />
      <CTA onEnquire={onEnquire} />
    </>
  );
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
