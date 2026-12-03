// ============================================================================
// SHARED API & FORMATTING HELPERS (frontend/js/api.js)
// ============================================================================
// Loaded before page scripts so every page shares one consistent API client,
// XSS escaper, debounce helper, and currency formatter.
// ============================================================================

const API_BASE_URL = "http://127.0.0.1:8000";
const PLACEHOLDER_IMAGE = `${API_BASE_URL}/static/images/categories/placeholder.jpg`;

// WHY escapeHtml: Prevents broken HTML or XSS injection whenever database
// text is interpolated inside `.innerHTML` templates.
function escapeHtml(value) {
  // WHY `??`: Falls back to "" only for null/undefined, keeping `0` intact.
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// WHY debounce (closure): Delays running a search/filter callback until the
// user pauses typing, preventing an API request on every keystroke.
function debounce(callback, delayMs = 250) {
  let timerId = null;
  return (...args) => {
    window.clearTimeout(timerId);
    timerId = window.setTimeout(() => callback(...args), delayMs);
  };
}

function formatRupees(amount) {
  const numericAmount = Number(amount ?? 0);
  const formatted = numericAmount.toLocaleString("en-PK", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return `Rs. ${formatted}`;
}

function buildQueryString(params = {}) {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (
      value !== "" &&
      value !== null &&
      value !== undefined &&
      value !== false
    ) {
      searchParams.set(key, String(value));
    }
  }
  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
}

async function fetchJsonFromApi(path, queryParams = {}) {
  const url = `${API_BASE_URL}${path}${buildQueryString(queryParams)}`;
  const response = await fetch(url);
  if (!response.ok) {
    const errorMessage = await extractApiErrorMessage(response);
    throw new Error(errorMessage);
  }
  return response.json();
}

async function sendJsonToApi(path, method, payload = null) {
  const options = {
    method,
    headers: { "Content-Type": "application/json" },
  };
  if (payload !== null) {
    options.body = JSON.stringify(payload);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, options);
  if (!response.ok) {
    const errorMessage = await extractApiErrorMessage(response);
    throw new Error(errorMessage);
  }

  // WHY 204 check: DELETE endpoints return 204 No Content with an empty body,
  // so calling `response.json()` on them would throw a SyntaxError.
  if (response.status === 204) {
    return null;
  }
  return response.json();
}

async function extractApiErrorMessage(response) {
  try {
    const errorBody = await response.json();
    if (typeof errorBody.detail === "string") {
      return errorBody.detail;
    }
    if (Array.isArray(errorBody.detail) && errorBody.detail.length > 0) {
      return errorBody.detail[0].msg ?? `Request failed (${response.status})`;
    }
  } catch {
    // Fall back to status code when the error response is not valid JSON.
  }
  return `Request failed (${response.status})`;
}

function renderApiStatusBadge(isConnected, label) {
  const badge = document.getElementById("api-status");
  if (!badge) {
    return;
  }
  const dotColorClass = isConnected ? "bg-emerald-700" : "bg-red-600";
  badge.innerHTML = `
    <span class="w-2 h-2 rounded-full ${dotColorClass}" aria-hidden="true"></span>
    <span>${escapeHtml(label)}</span>
  `;
}
