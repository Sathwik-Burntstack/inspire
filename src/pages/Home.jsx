import React from "react";
import { Link } from "react-router-dom";
import Reviews from "../components/Reviews.jsx";
import { CTA } from "../components/Shared.jsx";
import { GallerySection } from "./Gallery.jsx";
import { ResultsSection, ContactDetails } from "./ContentPages.jsx";
export default function Home({ onEnquire, results, reviews, heroImage }) {
  return (
    <>
      <section
        className="hero"
        id="home"
        style={
          heroImage
            ? { "--hero-photo": `url("${heroImage.replaceAll('"', "%22")}")` }
            : undefined
        }
      >
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              {"✦ HOME-BASED TUITION · EAST MARREDPALLY"}
            </div>
            <h1>
              {"Every great future begins with "}
              <em>{"the right guidance."}</em>
            </h1>
            <p>
              {
                "A welcoming place for students to understand concepts, ask questions with confidence and grow stronger — one lesson at a time."
              }
            </p>
            <div className="actions">
              <button className="button orange" onClick={() => onEnquire()}>
                {"Enquire about a demo"}
              </button>
              <a
                className="button ghost whatsapp-only"
                target="_blank"
                rel="noopener"
                href="https://wa.me/919912342261?text=Hello%20Inspire%2C%20I%20want%20to%20enquire%20about%20tuition"
                aria-label="Chat with Inspire on WhatsApp"
              >
                <img src="/assets/whatsapp.svg" alt="" aria-hidden="true" />
              </a>
            </div>
            <div className="stats">
              <div>
                <b>{"2013"}</b>
                <span>{"Established"}</span>
              </div>
              <div>
                <b>{"3rd–10th"}</b>
                <span>{"School classes"}</span>
              </div>
              <div>
                <b>{"Inter"}</b>
                <span>{"MPC · BiPC · MEC · CEC"}</span>
              </div>
            </div>
          </div>
          <div className="hero-art hero-reference">
            <img
              src="/assets/hero-reference.jpg"
              alt="Students learning together at Inspire"
              fetchPriority="high"
            />
            <div className="hero-caption">{"Personal guidance since 2013"}</div>
            <div className="art-card">
              <div className="art-top">
                {"THE INSPIRE WAY "}
                <span>{"LEARN TO LEAD ✦"}</span>
              </div>
              <div className="rings">
                <div className="ring one"></div>
                <div className="ring two"></div>
                <div className="star">
                  <img
                    src="/assets/classroom-mentor.jpg"
                    alt="Inspire mentor guiding students through their studies"
                  />
                </div>
                <span className="pill p1">{"Learn"}</span>
                <span className="pill p2">{"Practice"}</span>
                <span className="pill p3">{"Grow"}</span>
              </div>
              <div className="art-foot">
                {"CONCEPTS FIRST "}
                <b>{"Confidence follows."}</b>
              </div>
            </div>
            <div className="since">
              {"SINCE"}
              <br />
              <b>{"2013"}</b>
            </div>
            <div className="note">
              {"✦ Small batches"}
              <br />
              <b>{"Personal attention"}</b>
            </div>
          </div>
        </div>
        <div className="hero-footer">
          {"SCROLL TO EXPLORE "}
          <span>{"↓"}</span>
          {" PERSONAL LEARNING. REAL PROGRESS."}
        </div>
      </section>

      <div className="marquee">
        <div>
          {
            "PERSONAL ATTENTION ✦ REGULAR TESTS ✦ SUBJECT-WISE TEACHING ✦ STRONGER FOUNDATIONS ✦ EXAM PREPARATION ✦ PERSONAL ATTENTION ✦ REGULAR TESTS ✦ SUBJECT-WISE TEACHING ✦"
          }
        </div>
      </div>

      <section className="section" id="about">
        <div className="wrap split">
          <div className="posterbox">
            <img
              src="/assets/posters/poster-02.jpg"
              alt="Original Inspire Educational Institutions promotional poster"
              loading="lazy"
            />
            <div className="badge">
              {"✦ Since 2013"}
              <br />
              <small>{"Learn to Lead"}</small>
            </div>
          </div>
          <div className="">
            <div className="kicker">{"01 / GET TO KNOW INSPIRE"}</div>
            <h2>
              {"Not just tuition."}
              <br />
              <em>{"A place to be understood."}</em>
            </h2>
            <p>
              {
                "Inspire Educational Institutions offers the focused support of a tuition centre in a familiar home-based setting in East Marredpally. We believe students learn better when they can ask questions freely and receive attention where they need it."
              }
            </p>
            <p>
              {
                "Our approach combines textbook coverage, regular practice, doubt-clearing and exam-focused preparation to build lasting confidence."
              }
            </p>
            <div className="checks">
              <span>{"✓ Individual attention"}</span>
              <span>{"✓ Subject-wise support"}</span>
              <span>{"✓ Regular assessments"}</span>
              <span>{"✓ Concept clarification"}</span>
            </div>
            <button className="textbtn" onClick={() => onEnquire()}>
              {"Talk to us about your child's learning"}
            </button>
          </div>
        </div>
      </section>

      <section className="section cream" id="programs">
        <div className="wrap">
          <div className="sectiontop">
            <div>
              <div className="kicker">{"02 / CLASSES & SUBJECTS"}</div>
              <h2>
                {"The right support,"}
                <br />
                <em>{"at every stage."}</em>
              </h2>
            </div>
            <p>
              {
                "Clear academic guidance tailored to the different needs of school and Intermediate students."
              }
            </p>
          </div>
          <div className="cards">
            <article className="program dark">
              <div className="num">{"01 / SCHOOL FOUNDATION"}</div>
              <div className="symbol">{"✎"}</div>
              <h3>{"Classes 3–8"}</h3>
              <p>
                {
                  "All-subject support with textbook coverage, foundational concepts, consistent practice and doubt clarification."
                }
              </p>
              <div className="tags">
                <span>{"All subjects"}</span>
                <span>{"Core concepts"}</span>
              </div>
              <button onClick={() => onEnquire()}>{"Enquire now"}</button>
            </article>
            <article className="program">
              <div className="num">{"02 / EXAM READINESS"}</div>
              <div className="symbol">{"◎"}</div>
              <h3>{"Classes 9–10"}</h3>
              <p>
                {
                  "Special focus on Maths and Science, chapter-wise tests, revision and examination-pattern preparation."
                }
              </p>
              <div className="tags">
                <span>{"Maths"}</span>
                <span>{"Science"}</span>
                <span>{"Revision"}</span>
              </div>
              <button onClick={() => onEnquire()}>{"Enquire now"}</button>
            </article>
            <article className="program">
              <div className="num">{"03 / INTERMEDIATE"}</div>
              <div className="symbol">{"✧"}</div>
              <h3>{"Intermediate"}</h3>
              <p>
                {
                  "Academic support for Intermediate streams. Contact us to confirm current subject and batch availability."
                }
              </p>
              <div className="tags">
                <span>{"MPC"}</span>
                <span>{"BiPC"}</span>
                <span>{"MEC"}</span>
                <span>{"CEC"}</span>
              </div>
              <button onClick={() => onEnquire()}>{"Enquire now"}</button>
            </article>
          </div>
          <div className="boards board-strip" aria-label="Education boards">
            <h3>{"Boards & programmes"}</h3>
            <div className="board-tiles">
              <div className="board-tile">
                <div className="board-mark">
                  <img
                    src="/assets/boards/cbse.png"
                    alt="Central Board of Secondary Education emblem"
                    width="120"
                    height="90"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <strong>{"CBSE"}</strong>
                <span>{"Central Board"}</span>
              </div>
              <div className="board-tile">
                <div className="board-mark">
                  <img
                    src="/assets/boards/icse.png"
                    alt="Council for the Indian School Certificate Examinations emblem"
                    width="120"
                    height="90"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <strong>{"ICSE"}</strong>
                <span>{"CISCE"}</span>
              </div>
              <div className="board-tile">
                <div className="board-mark">
                  <img
                    src="/assets/boards/telangana-inter.png"
                    alt="Telangana Board of Intermediate Education emblem"
                    width="120"
                    height="90"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <strong>{"Telangana"}</strong>
                <span>{"Intermediate Board"}</span>
              </div>
              <div className="board-tile">
                <div className="board-mark">
                  <img
                    src="/assets/boards/cambridge.svg"
                    alt="University of Cambridge crest"
                    width="120"
                    height="90"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <strong>{"Cambridge"}</strong>
                <span>{"International"}</span>
              </div>
              <div className="board-tile">
                <div className="board-mark">
                  <img
                    src="/assets/boards/ib.svg"
                    alt="International Baccalaureate logo"
                    width="120"
                    height="90"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <strong>{"IB"}</strong>
                <span>{"International Baccalaureate"}</span>
              </div>
            </div>
            <p className="board-note">
              {
                "Telangana SSC support is also available to enquire about. Please confirm current board availability. "
              }
              <a href="/assets/boards/SOURCES.txt">{"Logo credits"}</a>
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="why">
        <div className="wrap">
          <div className="center">
            <div className="kicker">{"03 / THE INSPIRE EXPERIENCE"}</div>
            <h2>
              {"Why families choose Inspire: every student deserves"}
              <br />
              <em>{"their moment to shine."}</em>
            </h2>
            <p>
              {
                "Practical learning priorities designed around each student's progress."
              }
            </p>
          </div>
          <div className="features">
            <article className="">
              <i>{"◉"}</i>
              <h3>{"Personal attention"}</h3>
              <p>{"Small-batch learning and room to ask questions."}</p>
              <div className="feature-extra">
                <p>
                  {
                    "Students can ask questions in small batches and receive help where they need it most."
                  }
                </p>
                <Link to="/about#personal-attention">{"Read more"}</Link>
              </div>
            </article>
            <article className="">
              <i>{"✦"}</i>
              <h3>{"Subject-wise teachers"}</h3>
              <p>{"Focused guidance across academic subjects."}</p>
              <div className="feature-extra">
                <p>
                  {
                    "Guidance is matched to the student's subjects and learning needs."
                  }
                </p>
                <Link to="/about#subject-wise-teaching">{"Read more"}</Link>
              </div>
            </article>
            <article className="">
              <i>{"▤"}</i>
              <h3>{"Chapter-wise tests"}</h3>
              <p>
                {"Regular assessments to identify and close learning gaps."}
              </p>
              <div className="feature-extra">
                <p>
                  {
                    "Regular tests show which concepts need another look before exams."
                  }
                </p>
                <Link to="/about#chapter-tests">{"Read more"}</Link>
              </div>
            </article>
            <article className="">
              <i>{"∑"}</i>
              <h3>{"Maths & Science practice"}</h3>
              <p>{"Consistent practice for strong fundamentals."}</p>
              <div className="feature-extra">
                <p>
                  {
                    "Step-by-step practice strengthens Maths and Science fundamentals."
                  }
                </p>
                <Link to="/about#practice">{"Read more"}</Link>
              </div>
            </article>
            <article className="">
              <i>{"↗"}</i>
              <h3>{"Exam-focused preparation"}</h3>
              <p>{"Revision aligned with school examination patterns."}</p>
              <div className="feature-extra">
                <p>
                  {
                    "Revision follows school examination patterns and question types."
                  }
                </p>
                <Link to="/about#exam-preparation">{"Read more"}</Link>
              </div>
            </article>
            <article className="">
              <i>{"♡"}</i>
              <h3>{"Friendly environment"}</h3>
              <p>{"Comfortable learning that encourages confidence."}</p>
              <div className="feature-extra">
                <p>
                  {
                    "A comfortable setting helps students speak up and learn confidently."
                  }
                </p>
                <Link to="/about#learning-environment">{"Read more"}</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <span>{"“"}</span>
          <h2>
            {"When a student feels understood, "}
            <em>{"learning feels possible."}</em>
          </h2>
          <button className="button orange" onClick={() => onEnquire()}>
            {"Start with an enquiry"}
          </button>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sectiontop">
            <div>
              <div className="kicker">{"04 / OUR APPROACH"}</div>
              <h2>
                {"Small steps."}
                <br />
                <em>{"Stronger outcomes."}</em>
              </h2>
            </div>
            <p>
              {
                "A consistent rhythm that makes learning clearer and more manageable."
              }
            </p>
          </div>
          <div className="steps">
            <article className="">
              <b>{"01"}</b>
              <h3>{"Understand"}</h3>
              <p>{"Discuss the student's learning needs."}</p>
            </article>
            <article className="">
              <b>{"02"}</b>
              <h3>{"Explain"}</h3>
              <p>{"Build concepts with syllabus-based teaching."}</p>
            </article>
            <article className="">
              <b>{"03"}</b>
              <h3>{"Practice"}</h3>
              <p>{"Reinforce learning with exercises and revision."}</p>
            </article>
            <article className="">
              <b>{"04"}</b>
              <h3>{"Review"}</h3>
              <p>{"Use tests to guide the next steps."}</p>
            </article>
          </div>
        </div>
      </section>

      <GallerySection preview />

      <section className="section" id="timings">
        <div className="wrap split timings">
          <div className="">
            <div className="kicker">{"06 / BATCH TIMINGS"}</div>
            <h2>
              {"Learning that fits"}
              <br />
              <em>{"your evening."}</em>
            </h2>
            <p>
              {
                "These evening options appear in Inspire's supplied promotional materials. Please confirm the current schedule, fees and available seats."
              }
            </p>
            <button className="button orange" onClick={() => onEnquire()}>
              {"Ask about batches"}
            </button>
          </div>
          <div className="schedule">
            <div className="schedulehead">
              {"EVENING BATCHES "}
              <span>{"◷"}</span>
            </div>
            <div>
              <span>{"Batch option 01"}</span>
              <b>{"5:30 PM – 7:30 PM"}</b>
            </div>
            <div>
              <span>{"Batch option 02"}</span>
              <b>{"6:00 PM – 8:30 PM"}</b>
            </div>
            <small>{"Fees and subject allocation: please enquire."}</small>
          </div>
        </div>
      </section>

      <section className="section cream" id="faq">
        <div className="wrap split faq">
          <div className="">
            <div className="kicker">{"07 / FREQUENTLY ASKED"}</div>
            <h2>
              {"Questions?"}
              <br />
              <em>{"We've got answers."}</em>
            </h2>
            <p>{"Everything you need before getting in touch."}</p>
          </div>
          <div className="">
            <details>
              <summary>{"Which classes can enquire?"}</summary>
              <p>
                {
                  "Classes 3–10 and Intermediate (MPC, BiPC, MEC, CEC) are listed in the supplied materials. Confirm subjects directly."
                }
              </p>
            </details>
            <details>
              <summary>{"Which boards are covered?"}</summary>
              <p>
                {
                  "CBSE, ICSE and SSC are frequently mentioned. Some posters also mention Cambridge and IB; please confirm current availability."
                }
              </p>
            </details>
            <details>
              <summary>{"Where are classes held?"}</summary>
              <p>
                {
                  "At the home-based tuition centre in East Marredpally, opposite the HMWS Water Tank, near Shenoy Hospital."
                }
              </p>
            </details>
            <details>
              <summary>{"Is a free demo available?"}</summary>
              <p>
                {
                  "You can enquire about a demo class. Please confirm whether a free demo is currently offered."
                }
              </p>
            </details>
            <details>
              <summary>{"What are the fees?"}</summary>
              <p>
                {
                  "Current fees are not provided in the supplied materials. Contact the centre for details."
                }
              </p>
            </details>
            <details>
              <summary>{"Do you offer online or home visits?"}</summary>
              <p>
                {
                  "The shared brief describes students coming to the tutor's home. Other formats are not confirmed."
                }
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="section cream" id="study-materials">
        <div className="wrap">
          <div className="sectiontop">
            <div>
              <div className="kicker">{"08 / STUDY MATERIALS"}</div>
              <h2>
                {"Learn beyond"}
                <br />
                <em>{"the classroom."}</em>
              </h2>
            </div>
            <p>
              {
                "Ask for question papers and practice resources matched to your child's board, class and subject."
              }
            </p>
          </div>
          <div className="material-grid">
            <article>
              <div className="num">{"PRIMARY · CLASSES 3–5"}</div>
              <h3>{"Build the foundations"}</h3>
              <p>{"Maths, Science, Social Studies and Languages."}</p>
            </article>
            <article>
              <div className="num">{"MIDDLE & HIGH · CLASSES 6–10"}</div>
              <h3>{"Practice by subject"}</h3>
              <p>
                {
                  "Maths, Physics, Chemistry, Biology, Social Studies, English, Telugu and Hindi."
                }
              </p>
            </article>
            <article>
              <div className="num">{"INTERMEDIATE"}</div>
              <h3>{"Stream-focused support"}</h3>
              <p>{"MPC, BiPC, MEC and CEC."}</p>
            </article>
          </div>
          <div className="centerbtn">
            <Link className="button outline" to="/study-materials">
              {"Explore study materials"}
            </Link>
          </div>
        </div>
      </section>
      <ResultsSection preview published={results} />
      <Reviews preview extraReviews={reviews} />

      <CTA onEnquire={onEnquire} />
      <section className="section contact">
        <div className="wrap">
          <ContactDetails />
        </div>
      </section>
    </>
  );
}
