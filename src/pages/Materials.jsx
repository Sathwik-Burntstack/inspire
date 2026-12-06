import React, { useState } from "react";
import reference from "../data/reference.json";
import {
  CTA,
  Dialog,
  ExternalLink,
  PageHero,
  SectionHeading,
} from "../components/Shared.jsx";

export default function Materials({ onEnquire }) {
  const [query, setQuery] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [subject, setSubject] = useState("");
  const [type, setType] = useState("");
  const [preview, setPreview] = useState(null);
  const rows = reference.materials.filter(
    (item) =>
      (!classFilter || item.classCategory === classFilter) &&
      (!subject || item.subject === subject) &&
      (!type || item.materialType === type) &&
      `${item.title} ${item.chapter} ${item.topic}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const filters = [
    ["Class", classFilter, setClassFilter, "classCategory"],
    ["Subject", subject, setSubject, "subject"],
    ["Material type", type, setType, "materialType"],
  ];
  return (
    <>
      <PageHero
        label="Study Materials"
        title="Study Materials & Practice Worksheets"
        intro="Find notes, formula sheets, and practice worksheets. Search by class, subject, and material type, then preview or download a PDF."
      />
      <section className="section cream">
        <div className="wrap">
          <SectionHeading
            kicker="LEARN BEYOND THE CLASSROOM"
            title={
              <>
                A little practice.
                <br />
                <em>A clearer understanding.</em>
              </>
            }
          >
            Browse sample notes and practice sheets for Classes 6 to 12, ready
            to preview and download.
          </SectionHeading>
          <div className="material-filters">
            <label className="search-field">
              Search resources
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try quadratic equations or grammar"
              />
            </label>
            {filters.map(([label, value, setter, key]) => (
              <label key={key}>
                {label}
                <select
                  value={value}
                  onChange={(event) => setter(event.target.value)}
                >
                  <option value="">
                    All {label.toLowerCase()}
                    {label === "Class" ? "es" : "s"}
                  </option>
                  {[
                    ...new Set(reference.materials.map((item) => item[key])),
                  ].map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <div className="filter-status">
            <p role="status">
              {rows.length} {rows.length === 1 ? "resource" : "resources"} found
            </p>
            <button
              className="textbtn"
              onClick={() => {
                setQuery("");
                setClassFilter("");
                setSubject("");
                setType("");
              }}
            >
              Clear filters
            </button>
          </div>
          <div className="resource-grid">
            {rows.map((item) => (
              <article key={item.id} className="resource-card">
                <div className="resource-type">
                  <span aria-hidden="true">▤</span>
                  <span>{item.materialType}</span>
                </div>
                <div className="tags">
                  <span>{item.classLabel}</span>
                  <span>{item.subject}</span>
                  <span>Sample resource</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <p className="resource-chapter">{item.chapter}</p>
                <div className="resource-footer">
                  <small>
                    PDF · {item.fileSize} · {item.uploadDate}
                  </small>
                  <div className="actions">
                    <button
                      className="button outline"
                      onClick={() => setPreview(item)}
                    >
                      Preview
                    </button>
                    <a className="button orange" href={item.filePath} download>
                      Download PDF
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {!rows.length && (
            <div className="empty-state">
              <h3>No matching resources</h3>
              <p>
                Try another class, subject, or search term, or ask Inspire about
                a specific chapter.
              </p>
              <button className="button orange" onClick={onEnquire}>
                Request study material
              </button>
            </div>
          )}
          <p className="source-note">
            These sample study resources are for guided practice. They are not
            official board question papers. Ask your teacher which material
            matches your current syllabus.
          </p>
        </div>
      </section>
      <CTA onEnquire={onEnquire} />
      {preview && (
        <Dialog
          title="PDF preview"
          onClose={() => setPreview(null)}
          className="pdf-dialog"
        >
          <h2>{preview.title}</h2>
          <p>Sample resource · {preview.fileSize}</p>
          <iframe src={preview.filePath} title={preview.title} />
          <p>
            If the preview is unavailable on your device,{" "}
            <ExternalLink href={preview.filePath}>open the PDF</ExternalLink> or{" "}
            <a href={preview.filePath} download>
              download it
            </a>
            .
          </p>
        </Dialog>
      )}
    </>
  );
}
