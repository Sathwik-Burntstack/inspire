import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import google from "../data/reviews.json";
import { ExternalLink, SectionHeading } from "./Shared.jsx";

export default function Reviews({ preview = false, extraReviews = [] }) {
  const track = useRef(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rows = [
    ...google.reviews,
    ...extraReviews.map((item) => ({
      id: item.id,
      author: item.title,
      text: item.description,
      url: item.source_url,
      rating: item.rating,
      date: item.created_at?.slice(0, 10),
      isExcerpt: false,
      manual: true,
    })),
  ];
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    change();
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    if (paused || hovered || focused || reduced || rows.length < 2) return;
    // Advance through the original cards from left to right, without duplicate accessible content.
    const timer = setInterval(() => {
      const node = track.current;
      if (
        !node ||
        document.hidden ||
        node.getBoundingClientRect().bottom < 0 ||
        node.getBoundingClientRect().top > innerHeight
      )
        return;
      const end = node.scrollWidth - node.clientWidth;
      const distance = (node.querySelector("article")?.offsetWidth || 350) + 20;
      node.scrollTo({
        left:
          node.scrollLeft >= end - 4
            ? 0
            : Math.min(end, node.scrollLeft + distance),
        behavior: "smooth",
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, hovered, focused, reduced, rows.length]);
  function move(direction) {
    setPaused(true);
    const node = track.current;
    const distance = (node.querySelector("article")?.offsetWidth || 350) + 20;
    node.scrollBy({
      left: direction * distance,
      behavior: reduced ? "instant" : "smooth",
    });
  }
  return (
    <section className="section cream" id="reviews">
      <div className="wrap">
        <SectionHeading
          kicker="WORDS FROM OUR COMMUNITY"
          title={
            <>
              Real experiences.
              <br />
              <em>In their own words.</em>
            </>
          }
        >
          Read original excerpts from students and families on Google, with a
          link to each complete review.
        </SectionHeading>
        <div className="review-summary">
          <div>
            <span className="google-word">Google</span>
            <strong>
              {google.rating.toFixed(1)} <span>/ 5</span>
            </strong>
            <span
              className="stars"
              aria-label={`${google.rating} out of 5 stars`}
            >
              ★★★★★
            </span>
            <p>
              {google.count} reviews · Checked{" "}
              {new Date(google.checkedOn).toLocaleDateString("en-IN", {
                dateStyle: "medium",
                timeZone: "UTC",
              })}
            </p>
          </div>
          <ExternalLink href={google.source} className="button outline">
            Read all Google reviews
          </ExternalLink>
        </div>
        <div className="review-controls">
          <span className="review-hint">
            Swipe or use the controls to explore
          </span>
          <button aria-label="Previous reviews" onClick={() => move(-1)}>
            ‹
          </button>
          <button
            className="pause-reviews"
            aria-label={
              paused ? "Play review scrolling" : "Pause review scrolling"
            }
            aria-pressed={paused}
            disabled={reduced}
            onClick={() => setPaused(!paused)}
          >
            {paused || reduced ? "Play" : "Pause"}
          </button>
          <button aria-label="Next reviews" onClick={() => move(1)}>
            ›
          </button>
        </div>
        <div
          className="review-grid"
          ref={track}
          role="region"
          aria-label="Google review cards"
          tabIndex={0}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setFocused(false);
          }}
          onTouchStart={() => setPaused(true)}
          onKeyDown={(event) => {
            if (
              event.target === event.currentTarget &&
              ["ArrowLeft", "ArrowRight"].includes(event.key)
            ) {
              event.preventDefault();
              move(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}
        >
          {rows.map((review) => (
            <article className="review-card" key={review.id}>
              <div className="review-card-head">
                <span className="review-avatar" aria-hidden="true">
                  {review.author
                    .split(" ")
                    .map((word) => word[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <div>
                  {review.authorUrl ? (
                    <ExternalLink
                      className="review-author"
                      href={review.authorUrl}
                    >
                      {review.author}
                    </ExternalLink>
                  ) : (
                    <strong>{review.author}</strong>
                  )}
                  <time dateTime={review.date}>
                    {review.date &&
                      new Date(review.date).toLocaleDateString("en-IN", {
                        month: "short",
                        year: "numeric",
                        timeZone: "UTC",
                      })}
                  </time>
                </div>
                <span
                  className="google-g"
                  aria-label={review.manual ? "Shared by Inspire" : "Google"}
                >
                  {review.manual ? "I" : "G"}
                </span>
              </div>
              {review.rating && (
                <span
                  className="stars"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </span>
              )}
              <blockquote>
                “{review.text}
                {review.isExcerpt ? "…" : ""}”
              </blockquote>
              <div className="review-source">
                <span>
                  {review.isExcerpt
                    ? "Original Google review excerpt"
                    : "Shared by Inspire"}
                </span>
                {review.url && (
                  <ExternalLink href={review.url}>
                    Read original review
                  </ExternalLink>
                )}
              </div>
            </article>
          ))}
        </div>
        <p className="source-note">
          A selection of public reviews, reproduced as excerpts. Ratings and
          review counts may change; visit Google for the latest feedback.
        </p>
        {preview && (
          <div className="centerbtn">
            <Link className="button outline" to="/reviews">
              Explore all reviews
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
