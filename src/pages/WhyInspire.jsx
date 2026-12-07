import React from "react";
import { Link } from "react-router-dom";
import { CTA, PageHero, SectionHeading } from "../components/Shared.jsx";

const reasons = [
  ["01", "Personal attention", "Students learn at different speeds. We make room for questions, explain the difficult parts patiently, and keep families informed about progress."],
  ["02", "Strong fundamentals", "Clear concepts come before memorising answers. Lessons connect textbook topics with guided examples so students understand what they are doing."],
  ["03", "Regular practice", "Chapter exercises, revision, and feedback help students recognise what they know and where they need another explanation."],
];

export default function WhyInspire({ onEnquire, content = [] }) {
  const uploadedPosters = content.filter((item) => item.kind === "poster" && item.image_url);
  const posters = [
    ...uploadedPosters,
    ...Array.from({ length: 9 }, (_, index) => ({
        id: `poster-${index}`,
        title: `Inspire poster ${index + 1}`,
        image_url: `/assets/posters/poster-${String(index + 1).padStart(2, "0")}.jpg`,
      })),
  ];
  const uploadedVideos = content.filter((item) => item.kind === "video" && item.image_url);
  const videos = [...uploadedVideos, ...Array.from({ length: 9 }, (_, index) => ({
    id: `video-${index}`,
    title: `Inspire promotional video ${index + 1}`,
    image_url: `/assets/videos/clip-${String(index + 1).padStart(2, "0")}.mp4`,
  }))];
  return (
    <>
      <PageHero
        label="Why Inspire"
        title="Why Inspire?"
        intro="A welcoming place to ask questions, understand concepts, and build confidence through steady practice."
      />
      <section className="section why-intro">
        <div className="wrap split">
          <div>
            <div className="kicker">LEARN TO LEAD · SINCE 2013</div>
            <h2>Guidance that meets students <em>where they are.</em></h2>
            <p>At Inspire Educational Institutions in East Marredpally, learning starts with listening. We support school and Intermediate students with clear teaching, patient doubt clearing, and a consistent routine.</p>
            <div className="actions">
              <button className="button orange" onClick={onEnquire}>Ask about a demo</button>
              <a className="button outline" href="tel:+919912342261">Call Inspire</a>
            </div>
          </div>
          <figure className="why-photo">
            <img src="/assets/inspire-study-session.jpg" alt="Students working together during an Inspire study session" loading="lazy" />
            <figcaption>Focused learning in a familiar setting.</figcaption>
          </figure>
        </div>
      </section>
      <section className="section cream">
        <div className="wrap">
          <SectionHeading kicker="THE INSPIRE APPROACH" title={<>Three things that <em>make a difference.</em></>}>Support is most effective when students can understand, practise, and ask again.</SectionHeading>
          <div className="why-reasons">
            {reasons.map(([number, title, description]) => (
              <article key={title}>
                <span>{number}</span><h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHeading kicker="PROGRAMMES" title={<>A path for <em>every stage.</em></>}>Classes 3–10 and Intermediate, with small batches and room for questions.</SectionHeading>
          <div className="why-programmes">
            <Link to="/classes#primary-tuition">Primary <strong>Classes 3–5</strong><span>Explore classes →</span></Link>
            <Link to="/classes#middle-high-tuition">Middle & High <strong>Classes 6–10</strong><span>Explore classes →</span></Link>
            <Link to="/classes#intermediate">Intermediate <strong>MPC · BiPC · CEC · MEC</strong><span>Explore classes →</span></Link>
          </div>
        </div>
      </section>
      <section className="section cream" id="inspire-posters">
        <div className="wrap">
          <SectionHeading kicker="FROM INSPIRE" title={<>Our posters <em>& updates.</em></>}>Browse the promotional material shared by Inspire.</SectionHeading>
          <div className="why-posters">
            {posters.map((poster) => (
              <a key={poster.id} href={poster.image_url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${poster.title}`}>
                <img src={poster.image_url} alt={poster.title} loading="lazy" />
                <strong>{poster.title}</strong>
              </a>
            ))}
          </div>
          <div className="why-print-links">
            <strong>Original print artwork</strong>
            {[
              ["inspire-pamphlet.pdf", "Pamphlet"],
              ["inspire-pamphlet-compact.pdf", "Compact pamphlet"],
              ["inspire-pamphlet-3.pdf", "Pamphlet 3"],
              ["inspire-flute-board.pdf", "Flute board"],
              ["inspire-anniversary-13-16.pdf", "Anniversary 13–16"],
              ["inspire-anniversary.pdf", "Anniversary"],
              ["inspire-sticker-1.pdf", "Sticker 1"],
              ["inspire-sticker-2.pdf", "Sticker 2"],
              ["inspire-flex-4x3.pdf", "Flex artwork"],
              ["inspire-quarter-pamphlet.pdf", "Quarter pamphlet"],
              ["inspire-pamphlet-1.pdf", "Pamphlet 1"],
            ].map(([file, label]) => <a key={file} href={`/assets/posters/${file}`} target="_blank" rel="noopener noreferrer">{label} PDF ↗</a>)}
          </div>
          {videos.length > 0 && <>
            <h3 className="why-video-heading">Promotional videos</h3>
            <div className="why-videos">
              {videos.map((video) => video.image_url.includes("youtube.com") || video.image_url.includes("youtu.be") ?
                <a className="why-video-link" key={video.id} href={video.image_url} target="_blank" rel="noopener noreferrer">▶ {video.title}</a> :
                <video key={video.id} controls preload="none" playsInline src={video.image_url} aria-label={video.title} />)}
            </div>
          </>}
        </div>
      </section>
      <CTA onEnquire={onEnquire} />
    </>
  );
}
