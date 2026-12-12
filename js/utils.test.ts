import test from "node:test";
import assert from "node:assert/strict";
import {
  buildWhatsAppEnquiry,
  calculateTilt3D,
  filterCourses,
  filterGalleryItems,
  getConfiguredSocialLinks,
  getCourseFilterOptions,
  hasActiveCourseFilters,
  isTanmoyPhotoItem,
  MONITOR_TYPING_PHRASES,
  normalizeAccent,
  normalizeTheme,
  readAppearancePrefs,
  sanitizePhoneDigits,
  saveAppearancePrefs,
  stepTypingState,
  validateEnquiryForm,
  wrapIndex
} from "./utils.js";
import { SITE_DATA } from "./site-data.js";

test("theme and accent normalization + localStorage persistence", () => {
  assert.equal(normalizeTheme("dark"), "dark");
  assert.equal(normalizeTheme("light"), "light");
  assert.equal(normalizeTheme("invalid"), "light");

  assert.equal(normalizeAccent("emerald"), "emerald");
  assert.equal(normalizeAccent("ocean"), "ocean");
  assert.equal(normalizeAccent("amber"), "amber");
  assert.equal(normalizeAccent("rose"), "rose");
  assert.equal(normalizeAccent("neon"), "emerald");

  const backing = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => backing.get(k) ?? null,
    setItem: (k: string, v: string) => {
      backing.set(k, v);
    }
  };

  assert.equal(saveAppearancePrefs(mockStorage, { theme: "dark", accent: "ocean" }), true);
  assert.deepEqual(readAppearancePrefs(mockStorage), { theme: "dark", accent: "ocean" });

  // Independently toggle theme while keeping accent
  assert.equal(saveAppearancePrefs(mockStorage, { theme: "light", accent: "amber" }), true);
  assert.deepEqual(readAppearancePrefs(mockStorage), { theme: "light", accent: "amber" });
});

test("phone sanitization handles +91, leading 0, and formatting spaces", () => {
  assert.equal(sanitizePhoneDigits("9933342026"), "9933342026");
  assert.equal(sanitizePhoneDigits("+91 99333 42026"), "9933342026");
  assert.equal(sanitizePhoneDigits("09647395956"), "9647395956");
  assert.equal(sanitizePhoneDigits("12345"), "12345");
});

test("admission enquiry form validation catches missing and invalid fields", () => {
  const emptyResult = validateEnquiryForm({
    studentName: "",
    phone: "",
    course: "",
    centre: "",
    message: ""
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.studentName);
  assert.ok(emptyResult.errors.phone);
  assert.ok(emptyResult.errors.course);
  assert.ok(emptyResult.errors.centre);

  const badPhoneResult = validateEnquiryForm({
    studentName: "Aarav Sen",
    phone: "12345",
    course: "Computer Education",
    centre: "Karkaria",
    message: ""
  });
  assert.equal(badPhoneResult.valid, false);
  assert.ok(badPhoneResult.errors.phone);
  assert.equal(badPhoneResult.errors.studentName, undefined);

  const validResult = validateEnquiryForm({
    studentName: "Aarav Sen",
    phone: "+91 98765 43210",
    course: "Certificate Courses",
    centre: "Gopalpur",
    message: "Looking for morning batch details."
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.cleaned, {
    studentName: "Aarav Sen",
    phone: "9876543210",
    course: "Certificate Courses",
    centre: "Gopalpur",
    message: "Looking for morning batch details."
  });
});

test("WhatsApp enquiry builder targets 919933342026 with URL-encoded details", () => {
  const { text, url } = buildWhatsAppEnquiry({
    studentName: "Riya Das",
    phone: "9876543210",
    course: "Skill Development",
    centre: "Karkaria",
    message: "Please share batch timing."
  });

  assert.match(text, /Student Name: Riya Das/);
  assert.match(text, /Phone Number: 9876543210/);
  assert.match(text, /Course of Interest: Skill Development/);
  assert.match(text, /Preferred Centre: Karkaria/);
  assert.match(text, /Additional Message: Please share batch timing\./);
  assert.ok(url.startsWith("https://wa.me/919933342026?text="));
  assert.equal(decodeURIComponent(url.split("?text=")[1]), text);
});

test("social links filter hides unconfigured entries and preserves valid URLs", () => {
  // Default config has empty URLs so all unconfigured icons stay hidden
  assert.equal(getConfiguredSocialLinks(SITE_DATA.socialLinks).length, 0);

  const mixed = [
    { id: "instagram", name: "Instagram", url: "https://instagram.com/rgycsm" },
    { id: "facebook", name: "Facebook", url: "   " },
    { id: "x", name: "X", url: "" },
    { id: "linkedin", name: "LinkedIn", url: "https://linkedin.com/company/rgycsm" }
  ];
  const active = getConfiguredSocialLinks(mixed);
  assert.equal(active.length, 2);
  assert.deepEqual(
    active.map((i) => i.id),
    ["instagram", "linkedin"]
  );
});

test("gallery filtering and circular lightbox index wrapping", () => {
  assert.equal(filterGalleryItems(SITE_DATA.gallery, "All").length, SITE_DATA.gallery.length);
  const teachersOnly = filterGalleryItems(SITE_DATA.gallery, "Teachers");
  assert.equal(teachersOnly.length, 3);

  assert.equal(wrapIndex(0, -1, 7), 6);
  assert.equal(wrapIndex(6, 1, 7), 0);
  assert.equal(wrapIndex(2, 1, 7), 3);
});

test("site configuration preserves exact RGYCSM Google Maps URLs and 3 teachers", () => {
  assert.equal(SITE_DATA.teachers.length, 3);
  assert.equal(SITE_DATA.teachers[0].name, "Tanmoy Mondal");
  assert.equal(SITE_DATA.centres.length, 2);
  assert.equal(
    SITE_DATA.centres[0].embedUrl,
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d260.4685954674027!2d87.79743266179008!3d24.100951950618736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f9f5bf0c83ff4b%3A0xdd87002ca8ff2dd!2sRajeev%20Gandhi%20Youth%20Computer%20Training%20Centre!5e0!3m2!1sen!2sin!4v1797004995953!5m2!1sen!2sin"
  );
  assert.equal(
    SITE_DATA.centres[1].embedUrl,
    "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d780.2564362205825!2d87.78449530244492!3d24.144804305674523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f9f5bf0c83ff4b%3A0xdd87002ca8ff2dd!2sRajeev%20Gandhi%20Youth%20Computer%20Training%20Centre!5e0!3m2!1sen!2sin!4v1796999462138!5m2!1sen!2sin"
  );
});

test("multi-dimensional course filtering by category, duration, and learning level", () => {
  const options = getCourseFilterOptions(SITE_DATA.courses);
  assert.deepEqual(options.categories, [
    "Computer Education",
    "Skill Development",
    "Certificate Courses",
    "Career-oriented Learning"
  ]);
  assert.equal(options.durations.length, 3);
  assert.equal(options.levels.length, 3);

  assert.equal(
    filterCourses(SITE_DATA.courses, { category: "All", duration: "All", level: "All" }).length,
    SITE_DATA.courses.length
  );
  assert.equal(
    hasActiveCourseFilters({ category: "All", duration: "All", level: "All" }),
    false
  );

  // Filter by category
  const compEd = filterCourses(SITE_DATA.courses, {
    category: "Computer Education",
    duration: "All",
    level: "All"
  });
  assert.equal(compEd.length, 2);
  assert.equal(hasActiveCourseFilters({ category: "Computer Education" }), true);

  // Filter by duration + level combined
  const beginnerShort = filterCourses(SITE_DATA.courses, {
    category: "All",
    duration: "Short-Term (1–3 Months)",
    level: "Beginner"
  });
  assert.equal(beginnerShort.length, 2);

  // Narrow further by category -> single match
  const exactOne = filterCourses(SITE_DATA.courses, {
    category: "Skill Development",
    duration: "Short-Term (1–3 Months)",
    level: "Beginner"
  });
  assert.equal(exactOne.length, 1);
  assert.equal(exactOne[0].id, "skill-development-lab");

  // Impossible combination -> clean empty result
  const empty = filterCourses(SITE_DATA.courses, {
    category: "Career-oriented Learning",
    duration: "Short-Term (1–3 Months)",
    level: "Beginner"
  });
  assert.equal(empty.length, 0);
});

test("testimonials dataset provides 10 structured editable student learning journeys", () => {
  assert.equal(SITE_DATA.testimonials.length, 10);
  const firstFourNames = SITE_DATA.testimonials.slice(0, 4).map((t) => t.name);
  assert.deepEqual(firstFourNames, [
    "Subhajit Mondal",
    "Poulomi Banerjee",
    "Arindam Ghosh",
    "Rituja Das"
  ]);
  const ids = new Set<string>();
  for (const item of SITE_DATA.testimonials) {
    assert.ok(!ids.has(item.id));
    ids.add(item.id);
    assert.ok(item.name.length > 0);
    assert.ok(item.initials.length === 2);
    assert.ok(item.quote.length > 20);
    assert.ok(item.startingPoint.length > 0);
    assert.ok(item.outcome.length > 0);
    assert.ok(item.centre.includes("Centre"));
  }
});

test("3D tilt calculation computes bounded perspective angles and directional shadows", () => {
  const rect = { left: 100, top: 200, width: 300, height: 400 };

  const center = calculateTilt3D({ clientX: 250, clientY: 400, rect, maxTilt: 8 });
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);
  assert.equal(center.glareX, 50);
  assert.equal(center.glareY, 50);

  const topRight = calculateTilt3D({ clientX: 400, clientY: 200, rect, maxTilt: 8 });
  assert.equal(topRight.rotateY, 8);
  assert.equal(topRight.rotateX, 8);
  assert.equal(topRight.glareX, 100);
  assert.equal(topRight.glareY, 0);

  const bottomLeft = calculateTilt3D({ clientX: 100, clientY: 600, rect, maxTilt: 8 });
  assert.equal(bottomLeft.rotateY, -8);
  assert.equal(bottomLeft.rotateX, -8);

  // Out-of-bounds pointer clamps strictly to [-maxTilt, maxTilt]
  const clamped = calculateTilt3D({ clientX: 9999, clientY: -500, rect, maxTilt: 7.5 });
  assert.equal(clamped.rotateY, 7.5);
  assert.equal(clamped.rotateX, 7.5);

  // Zero-area rect falls back cleanly without NaN
  const zeroRect = calculateTilt3D({
    clientX: 10,
    clientY: 10,
    rect: { left: 0, top: 0, width: 0, height: 0 }
  });
  assert.equal(zeroRect.rotateX, 0);
  assert.equal(zeroRect.rotateY, 0);
});

test("Tanmoy Mondal photo detection targets exclusively Tanmoy Mondal containers", () => {
  const tanmoyTeachers = SITE_DATA.teachers.filter(isTanmoyPhotoItem);
  assert.equal(tanmoyTeachers.length, 1);
  assert.equal(tanmoyTeachers[0].id, "tanmoy-mondal");

  const tanmoyGallery = SITE_DATA.gallery.filter(isTanmoyPhotoItem);
  assert.equal(tanmoyGallery.length, 1);
  assert.equal(tanmoyGallery[0].id, "gal-teacher-1");

  assert.equal(isTanmoyPhotoItem({ id: "gal-classroom", title: "Classroom", image: "" }), false);
});

test("Hero monitor typing state machine types, holds, deletes, and loops seamlessly", () => {
  const samplePhrases = ["Hi", "Go"];
  let s: {
    phraseIndex: number;
    charCount: number;
    phase: "typing" | "holding" | "deleting";
    holdTicks: number;
    text: string;
  } = { phraseIndex: 0, charCount: 0, phase: "typing", holdTicks: 0, text: "" };

  s = stepTypingState(s, samplePhrases, 2);
  assert.equal(s.text, "H");
  s = stepTypingState(s, samplePhrases, 2);
  assert.equal(s.text, "Hi");
  // Next tick switches to holding
  s = stepTypingState(s, samplePhrases, 2);
  assert.equal(s.phase, "holding");
  assert.equal(s.text, "Hi");
  // Finish hold ticks -> deleting
  s = stepTypingState(s, samplePhrases, 2);
  s = stepTypingState(s, samplePhrases, 2);
  assert.equal(s.phase, "deleting");
  // Delete 2 chars + advance to phrase 1
  s = stepTypingState(s, samplePhrases, 2);
  assert.equal(s.text, "H");
  s = stepTypingState(s, samplePhrases, 2);
  assert.equal(s.text, "");
  s = stepTypingState(s, samplePhrases, 2);
  assert.equal(s.phraseIndex, 1);
  assert.equal(s.phase, "typing");
  assert.ok(MONITOR_TYPING_PHRASES.length >= 3);
});

