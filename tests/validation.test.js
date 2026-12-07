import test from "node:test";
import assert from "node:assert/strict";
import { formatIndianMobile, normalizeIndianMobile, validateContentDraft, validateEnquiry } from "../src/lib/validation.js";

test("Indian mobile inputs normalize to E.164 and reject invalid prefixes", () => {
  for (const input of ["9876543210", "09876543210", "919876543210", "+91 98765 43210", "+91-98765-43210"])
    assert.equal(normalizeIndianMobile(input), "+919876543210");
  for (const input of ["", "1234567890", "+1 9876543210", "+91 5876543210", "987654321", "98765432100", "98765abc10", "++919876543210"])
    assert.equal(normalizeIndianMobile(input), null);
  assert.equal(formatIndianMobile("9876543210"), "+91 98765 43210");
});

test("enquiry validates each required field and returns normalized values", () => {
  const invalid = validateEnquiry({ parentName: "1", phone: "+1 9876543210", studentClass: "", subject: "", preferredTime: "" });
  assert.deepEqual(Object.keys(invalid.errors), ["parentName", "phone", "studentClass", "subject", "preferredTime"]);
  const valid = validateEnquiry({ parentName: "  Asha   Rao ", phone: "+91 98765 43210", studentClass: "Class 10", subject: "Science", preferredTime: "Call to discuss" });
  assert.deepEqual(valid.errors, {});
  assert.equal(valid.values.parentName, "Asha Rao");
  assert.equal(valid.values.phone, "+919876543210");
});

test("admin content requires matching media and paper metadata", () => {
  const paper = { kind: "paper", title: "FA1 Mathematics", description: "", board: "CBSE", class_level: "10", subject: "Mathematics", image_url: "" };
  assert.equal(validateContentDraft(paper, null), "Choose a file before saving.");
  assert.equal(validateContentDraft(paper, { size: 100, type: "image/png" }), "Choose a PDF question paper.");
  assert.equal(validateContentDraft(paper, { size: 100, type: "application/pdf" }), "");
  assert.equal(validateContentDraft({ ...paper, board: "" }, { size: 100, type: "application/pdf" }), "Choose a board for the question paper.");
});
