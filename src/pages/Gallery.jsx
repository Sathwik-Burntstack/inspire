import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Dialog,
  ExternalLink,
  FilterButtons,
  PageHero,
  SectionHeading,
} from "../components/Shared.jsx";

const photos = [
  {
    src: "/assets/gallery/classroom.jpg",
    title: "Classroom",
    category: "Learning spaces",
    alt: "A student working at a whiteboard while two others watch at Inspire",
    source: "https://maps.app.goo.gl/sWx2aZPq19UQZ5MZ9",
  },
  {
    src: "/assets/inspire-study-session.jpg",
    title: "Guided study",
    category: "Teaching",
    alt: "Students writing in notebooks around a table during a small-group session at Inspire",
    source: "https://maps.app.goo.gl/wxFtnNq6Gju6DCzt6",
  },
  {
    src: "/assets/gallery/study-activities.jpg",
    title: "Notebook practice",
    category: "Study activities",
    alt: "Students working in notebooks while seated on an outdoor terrace at Inspire",
    source: "https://maps.app.goo.gl/hS3LPoZiPXGovfJW6",
  },
  {
    src: "/assets/gallery/learning-space.jpg",
    title: "Study materials",
    category: "Learning spaces",
    alt: "Open textbooks, papers, and a pencil case on a classroom desk",
    source:
      "https://www.pexels.com/photo/desk-with-papers-and-textbooks-in-classroom-5905437/",
    credit: "Sample photo · Katerina Holmes",
  },
  ...Array.from({ length: 9 }, (_, i) => ({
    src: `/assets/posters/poster-${String(i + 1).padStart(2, "0")}.jpg`,
    title: `Inspire poster ${i + 1}`,
    alt: `Original Inspire promotional poster ${i + 1}`,
    category: "Posters",
  })),
];

export function GallerySection({ preview = false }) {
  const [filter, setFilter] = useState("All photos");
  const [active, setActive] = useState(null);
  const rows = preview
    ? photos.slice(0, 3)
    : photos.filter(
        (photo) => filter === "All photos" || photo.category === filter,
      );
  const item = active === null ? null : rows[active];
  function move(step) {
    setActive((index) => (index + step + rows.length) % rows.length);
  }
  return (
    <section className="section cream" id="gallery">
      <div className="wrap">
        <SectionHeading
          kicker="INSPIRE IN FOCUS"
          title={
            <>
              A place to learn.
              <br />
              <em>Room to grow.</em>
            </>
          }
        >
          Explore the classroom, guided study sessions, and practice activities
          at Inspire.
        </SectionHeading>
        {!preview && (
          <FilterButtons
            label="Filter gallery photos"
            options={[
              "All photos",
              "Learning spaces",
              "Teaching",
              "Study activities",
              "Posters",
            ]}
            value={filter}
            onChange={setFilter}
          />
        )}
        <div className="gallery-cards">
          {rows.map((photo, index) => (
            <button
              key={photo.src}
              className={`gallery-tile ${photo.category === "Posters" ? "poster-tile" : ""}`}
              onClick={() => setActive(index)}
              aria-label={`Enlarge ${photo.title} photo`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <span>
                <strong>{photo.title}</strong>
                <small>{photo.credit || photo.category}</small>
              </span>
            </button>
          ))}
        </div>
        {preview ? (
          <div className="centerbtn">
            <Link className="button outline" to="/gallery">
              Explore the full gallery
            </Link>
          </div>
        ) : (
          <>
            <h3 className="videos-title">Shared promotional videos</h3>
            <p>
              Watch the original promotional clips shared by Inspire. Select a
              video to play.
            </p>
            <div className="videos">
              {Array.from({ length: 9 }, (_, i) => {
                const id = String(i + 1).padStart(2, "0");
                return (
                  <video
                    key={id}
                    controls
                    preload="none"
                    playsInline
                    poster={`/assets/videos/clip-${id}.jpg`}
                    aria-label={`Inspire promotional video ${i + 1}`}
                  >
                    <source
                      src={`/assets/videos/clip-${id}.mp4`}
                      type="video/mp4"
                    />
                    Your browser does not support this video.
                  </video>
                );
              })}
            </div>
          </>
        )}
      </div>
      {item && (
        <Dialog
          title="photo viewer"
          onClose={() => setActive(null)}
          className="gallery-dialog"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              move(-1);
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              move(1);
            }
          }}
        >
          <div>
            <h2>{item.title}</h2>
            <img src={item.src} alt={item.alt} />
            <div className="gallery-dialog-footer">
              <span aria-live="polite">
                {active + 1} of {rows.length}
              </span>
              {item.source && (
                <ExternalLink href={item.source}>
                  {item.credit || "View on Google Maps"}
                </ExternalLink>
              )}
              <div className="actions">
                <button
                  className="button outline"
                  onClick={() => move(-1)}
                  aria-label="Previous photo"
                >
                  ‹
                </button>
                <button
                  className="button outline"
                  onClick={() => move(1)}
                  aria-label="Next photo"
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        </Dialog>
      )}
    </section>
  );
}

export default function Gallery() {
  return (
    <>
      <PageHero
        title="Classroom Gallery"
        intro="See the classroom, guided study sessions, and practice activities at Inspire, alongside our original posters and videos."
      />
      <GallerySection />
    </>
  );
}
