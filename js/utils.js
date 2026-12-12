/**
 * Pure Application Logic & Validation Helpers for RGYCSM Website
 * Decoupled from DOM rendering so every behaviour is deterministically unit-tested.
 */

export const VALID_THEMES = ["light", "dark"];
export const VALID_ACCENTS = ["emerald", "ocean", "amber", "rose"];

export const STORAGE_KEYS = {
  theme: "rgycsm_theme",
  accent: "rgycsm_accent"
};

/**
 * Normalizes a saved or requested theme value.
 * @param {string | null | undefined} value
 * @returns {"light" | "dark"}
 */
export function normalizeTheme(value) {
  return value === "dark" ? "dark" : "light";
}

/**
 * Normalizes a saved or requested accent colour value.
 * @param {string | null | undefined} value
 * @returns {"emerald" | "ocean" | "amber" | "rose"}
 */
export function normalizeAccent(value) {
  if (value && VALID_ACCENTS.includes(value)) {
    return /** @type {"emerald" | "ocean" | "amber" | "rose"} */ (value);
  }
  return "emerald";
}

/**
 * Reads appearance preferences from a storage-like object safely.
 * @param {{ getItem: (key: string) => string | null } | null | undefined} storage
 * @returns {{ theme: "light" | "dark", accent: "emerald" | "ocean" | "amber" | "rose" }}
 */
export function readAppearancePrefs(storage) {
  try {
    const savedTheme = storage ? storage.getItem(STORAGE_KEYS.theme) : null;
    const savedAccent = storage ? storage.getItem(STORAGE_KEYS.accent) : null;
    return {
      theme: normalizeTheme(savedTheme),
      accent: normalizeAccent(savedAccent)
    };
  } catch {
    return { theme: "light", accent: "emerald" };
  }
}

/**
 * Persists appearance preferences to a storage-like object safely.
 * @param {{ setItem: (key: string, value: string) => void } | null | undefined} storage
 * @param {{ theme: string, accent: string }} prefs
 * @returns {boolean}
 */
export function saveAppearancePrefs(storage, prefs) {
  if (!storage) return false;
  try {
    storage.setItem(STORAGE_KEYS.theme, normalizeTheme(prefs.theme));
    storage.setItem(STORAGE_KEYS.accent, normalizeAccent(prefs.accent));
    return true;
  } catch {
    return false;
  }
}

/**
 * Normalizes an Indian mobile/phone number string to digits only (strips leading +91 or 0 if 11-12 digits).
 * @param {string} rawPhone
 * @returns {string}
 */
export function sanitizePhoneDigits(rawPhone) {
  const digits = String(rawPhone || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

/**
 * Validates the Admission Enquiry form fields.
 * @param {{
 *   studentName: string,
 *   phone: string,
 *   course: string,
 *   centre: string,
 *   message?: string
 * }} input
 * @returns {{ valid: boolean, errors: Record<string, string>, cleaned: { studentName: string, phone: string, course: string, centre: string, message: string } }}
 */
export function validateEnquiryForm(input) {
  /** @type {Record<string, string>} */
  const errors = {};

  const studentName = String(input?.studentName || "").trim();
  const rawPhone = String(input?.phone || "").trim();
  const phoneDigits = sanitizePhoneDigits(rawPhone);
  const course = String(input?.course || "").trim();
  const centre = String(input?.centre || "").trim();
  const message = String(input?.message || "").trim();

  if (studentName.length < 2) {
    errors.studentName = "Please enter the student's full name (at least 2 characters).";
  } else if (studentName.length > 100) {
    errors.studentName = "Student name must be 100 characters or fewer.";
  }

  if (!rawPhone) {
    errors.phone = "Please enter a valid 10-digit phone number.";
  } else if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
    errors.phone = "Please enter a valid 10-digit Indian mobile number (e.g., 9933342026).";
  }

  if (!course) {
    errors.course = "Please select a course category of interest.";
  }

  if (!centre) {
    errors.centre = "Please select your preferred learning centre.";
  }

  if (message.length > 500) {
    errors.message = "Additional message must be 500 characters or fewer.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    cleaned: {
      studentName,
      phone: phoneDigits,
      course,
      centre,
      message
    }
  };
}

/**
 * Formats the Admission Enquiry into a readable WhatsApp message and safe URL.
 * @param {{
 *   studentName: string,
 *   phone: string,
 *   course: string,
 *   centre: string,
 *   message?: string
 * }} cleaned
 * @param {string} [whatsappNumber="919933342026"]
 * @returns {{ text: string, url: string }}
 */
export function buildWhatsAppEnquiry(cleaned, whatsappNumber = "919933342026") {
  const lines = [
    "Hello RGYCSM,",
    "I would like to make an admission enquiry.",
    "",
    `Student Name: ${cleaned.studentName}`,
    `Phone Number: ${cleaned.phone}`,
    `Course of Interest: ${cleaned.course}`,
    `Preferred Centre: ${cleaned.centre}`
  ];

  if (cleaned.message) {
    lines.push(`Additional Message: ${cleaned.message}`);
  }

  const text = lines.join("\n");
  const cleanNumber = String(whatsappNumber || "919933342026").replace(/\D/g, "");
  const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;

  return { text, url };
}

/**
 * Filters configured social media links, hiding any entry without a valid http(s) URL.
 * @param {Array<{ id: string, name: string, url: string }>} links
 * @returns {Array<{ id: string, name: string, url: string }>}
 */
export function getConfiguredSocialLinks(links) {
  if (!Array.isArray(links)) return [];
  return links.filter((item) => {
    const trimmed = String(item?.url || "").trim();
    return /^https?:\/\/.+/i.test(trimmed);
  });
}

/**
 * Filters gallery items by category ("All" returns all items).
 * @template {{ category: string }} T
 * @param {T[]} items
 * @param {string} category
 * @returns {T[]}
 */
export function filterGalleryItems(items, category) {
  if (!Array.isArray(items)) return [];
  if (!category || category === "All") return items;
  return items.filter((item) => item.category === category);
}

/**
 * Filters courses by category, duration, and learning level simultaneously.
 * Any filter value set to "All" or empty string acts as a wildcard.
 * @template {{ category: string, duration: string, level: string }} T
 * @param {T[]} courses
 * @param {{ category?: string, duration?: string, level?: string }} filters
 * @returns {T[]}
 */
export function filterCourses(courses, filters) {
  if (!Array.isArray(courses)) return [];
  const category = filters?.category || "All";
  const duration = filters?.duration || "All";
  const level = filters?.level || "All";

  return courses.filter((course) => {
    const matchCategory = category === "All" || course.category === category;
    const matchDuration = duration === "All" || course.duration === duration;
    const matchLevel = level === "All" || course.level === level;
    return matchCategory && matchDuration && matchLevel;
  });
}

/**
 * Extracts unique ordered filter options (categories, durations, levels) from course data.
 * @param {Array<{ category: string, duration: string, level: string }>} courses
 * @returns {{ categories: string[], durations: string[], levels: string[] }}
 */
export function getCourseFilterOptions(courses) {
  if (!Array.isArray(courses)) {
    return { categories: [], durations: [], levels: [] };
  }
  const unique = (arr) => Array.from(new Set(arr.filter(Boolean)));
  return {
    categories: unique(courses.map((c) => c.category)),
    durations: unique(courses.map((c) => c.duration)),
    levels: unique(courses.map((c) => c.level))
  };
}

/**
 * Returns true if any course filter dimension is narrowed away from "All".
 * @param {{ category?: string, duration?: string, level?: string }} filters
 * @returns {boolean}
 */
export function hasActiveCourseFilters(filters) {
  return (
    (Boolean(filters?.category) && filters.category !== "All") ||
    (Boolean(filters?.duration) && filters.duration !== "All") ||
    (Boolean(filters?.level) && filters.level !== "All")
  );
}

/**
 * Computes next/previous circular index for sliders and gallery lightbox navigation.
 * @param {number} currentIndex
 * @param {number} delta
 * @param {number} total
 * @returns {number}
 */
export function wrapIndex(currentIndex, delta, total) {
  if (total <= 0) return 0;
  return ((currentIndex + delta) % total + total) % total;
}

/**
 * Curated phrases typed character-by-character inside the Hero computer monitor.
 */
export const MONITOR_TYPING_PHRASES = [
  "Learn Today. Lead Tomorrow.",
  "Practical Lab · Birbhum",
  "Office & Digital Skills",
  "Certificate Course Ready"
];

/**
 * Advances a deterministic character-by-character typing state machine by one step.
 * @param {{ phraseIndex: number, charCount: number, phase: "typing" | "holding" | "deleting", holdTicks: number }} current
 * @param {string[]} [phrases=MONITOR_TYPING_PHRASES]
 * @param {number} [holdDurationTicks=18]
 * @returns {{ phraseIndex: number, charCount: number, phase: "typing" | "holding" | "deleting", holdTicks: number, text: string }}
 */
export function stepTypingState(
  current,
  phrases = MONITOR_TYPING_PHRASES,
  holdDurationTicks = 18
) {
  const list = Array.isArray(phrases) && phrases.length > 0 ? phrases : MONITOR_TYPING_PHRASES;
  const safeIdx = wrapIndex(current?.phraseIndex ?? 0, 0, list.length);
  const phrase = list[safeIdx];
  let phraseIndex = safeIdx;
  let charCount = Math.max(0, Math.min(phrase.length, current?.charCount ?? 0));
  let phase = current?.phase || "typing";
  let holdTicks = Math.max(0, current?.holdTicks ?? 0);

  if (phase === "typing") {
    if (charCount < phrase.length) {
      charCount += 1;
    } else {
      phase = "holding";
      holdTicks = 0;
    }
  } else if (phase === "holding") {
    holdTicks += 1;
    if (holdTicks >= holdDurationTicks) {
      phase = "deleting";
      holdTicks = 0;
    }
  } else {
    if (charCount > 0) {
      charCount -= 1;
    } else {
      phraseIndex = wrapIndex(phraseIndex, 1, list.length);
      phase = "typing";
      charCount = 0;
    }
  }

  return {
    phraseIndex,
    charCount,
    phase,
    holdTicks,
    text: list[phraseIndex].slice(0, charCount)
  };
}

/**
 * Returns true if a teacher or gallery record displays Tanmoy Mondal's photograph.
 * Used to scope the 3D mouse-tracking perspective tilt exclusively to Tanmoy Mondal's photo containers.
 * @param {{ id?: string, name?: string, title?: string, photo?: string, image?: string } | null | undefined} item
 * @returns {boolean}
 */
export function isTanmoyPhotoItem(item) {
  if (!item || typeof item !== "object") return false;
  const src = String(item.photo || item.image || "");
  if (!src) return false;
  const id = String(item.id || "").toLowerCase();
  const label = `${item.name || ""} ${item.title || ""}`.toLowerCase();
  return (
    id === "tanmoy-mondal" ||
    id === "gal-teacher-1" ||
    label.includes("tanmoy mondal") ||
    src.includes("Sir_image")
  );
}

/**
 * Calculates smooth, bounded 3D perspective tilt angles, directional shadow shifts,
 * and specular sheen coordinates from a pointer position over a card bounding box.
 * @param {{
 *   clientX: number,
 *   clientY: number,
 *   rect: { left: number, top: number, width: number, height: number },
 *   maxTilt?: number,
 *   maxShadowShift?: number
 * }} params
 * @returns {{
 *   rotateX: number,
 *   rotateY: number,
 *   shadowX: number,
 *   shadowY: number,
 *   glareX: number,
 *   glareY: number
 * }}
 */
export function calculateTilt3D({
  clientX,
  clientY,
  rect,
  maxTilt = 7.5,
  maxShadowShift = 10
}) {
  if (!rect || rect.width <= 0 || rect.height <= 0) {
    return {
      rotateX: 0,
      rotateY: 0,
      shadowX: 8,
      shadowY: 12,
      glareX: 50,
      glareY: 50
    };
  }

  const rawNx = ((clientX - rect.left) / rect.width) * 2 - 1;
  const rawNy = ((clientY - rect.top) / rect.height) * 2 - 1;
  const nx = Math.max(-1, Math.min(1, rawNx));
  const ny = Math.max(-1, Math.min(1, rawNy));

  const rotateY = Number((nx * maxTilt).toFixed(3));
  const rotateX = Number((-ny * maxTilt).toFixed(3));
  const shadowX = Number((8 - nx * maxShadowShift).toFixed(2));
  const shadowY = Number((12 - ny * maxShadowShift).toFixed(2));
  const glareX = Number((((nx + 1) / 2) * 100).toFixed(1));
  const glareY = Number((((ny + 1) / 2) * 100).toFixed(1));

  return { rotateX, rotateY, shadowX, shadowY, glareX, glareY };
}
