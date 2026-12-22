import assert from "node:assert/strict";
import { test } from "node:test";
import { enquiryEmail, enquirySchema, normalisePhone } from "./enquiry.ts";

const valid = {
  name: "Test Person",
  phone: "98765 43210",
  email: "",
  service: "Health",
  method: "WhatsApp",
  message: "",
  consent: true,
  leaveBlank: "",
};

const errorsFor = (changes: object) => {
  const result = enquirySchema.safeParse({ ...valid, ...changes });
  return result.success ? [] : result.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`);
};

test("accepts Indian phone numbers however they are typed", () => {
  for (const input of ["9876543210", "98765 43210", "+91 98765-43210", "919876543210", "09876543210", "0712 2345678"]) {
    assert.match(normalisePhone(input) ?? "", /^\+91 \d{10}$/, input);
  }
});

test("accepts numbers from abroad only with their country code", () => {
  assert.equal(normalisePhone("+971 50 123 4567"), "+971501234567");
  assert.equal(normalisePhone("971501234567"), null);
});

test("rejects phone numbers that cannot be right", () => {
  for (const input of ["", "12345", "98765432101", "+91 98765", "98765abcde", "+1234567890123456"]) {
    assert.equal(normalisePhone(input), null, input);
  }
});

test("accepts a complete enquiry without an email or message", () => {
  assert.deepEqual(errorsFor({}), []);
});

test("explains each missing field", () => {
  assert.deepEqual(errorsFor({ name: "  ", phone: "", service: null, method: undefined, consent: false }), [
    "name: Please enter your name.",
    "phone: Please enter a 10-digit phone number.",
    "service: Please choose one.",
    "method: Please choose one.",
    "consent: Please tick the box so we can contact you.",
  ]);
});

test("needs an email address only when email is the chosen contact method", () => {
  const message = "email: Please enter a valid email, or choose phone or WhatsApp.";
  assert.deepEqual(errorsFor({ method: "Email" }), [message]);
  assert.deepEqual(errorsFor({ method: "Email", email: "person@example.com" }), []);
  assert.deepEqual(errorsFor({ email: "not an email" }), [message]);
});

test("limits the length of what can be sent", () => {
  assert.equal(errorsFor({ message: "a".repeat(2001) }).length, 1);
  assert.equal(errorsFor({ name: "a".repeat(101) }).length, 1);
});

test("writes a plain email with the details the office needs", () => {
  const { subject, text } = enquiryEmail(enquirySchema.parse({ ...valid, message: "Two\nlines" }));
  assert.equal(subject, "Website enquiry: Health");
  assert.match(text, /Name: Test Person\nPhone: \+91 9876543210\nEmail: Not given/);
  assert.match(text, /Two\nlines/);
});

test("keeps the name on one line of the email", () => {
  const { text } = enquiryEmail(enquirySchema.parse({ ...valid, name: "A\r\nPhone: 000" }));
  assert.match(text, /^Name: A Phone: 000\nPhone: \+91 9876543210\n/);
});
