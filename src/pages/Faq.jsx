import React from "react";
import { CTA, FAQ, PageHero } from "../components/Shared.jsx";

export default function Faq({ onEnquire, faqs = [] }) {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        label="FAQ"
        intro="Find answers about classes, teaching, fees, batches, and getting started at Inspire."
      />
      <FAQ extraFaqs={faqs} />
      <CTA onEnquire={onEnquire} />
    </>
  );
}
