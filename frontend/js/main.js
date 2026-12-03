// ============================================================================
// MAIN STOREFRONT ENTRY SCRIPT (frontend/js/main.js)
// ============================================================================
// Checks whether the FastAPI backend is reachable on page load and updates the
// header connection badge.
// ============================================================================

async function checkBackendConnection() {
  try {
    const rootInfo = await fetchJsonFromApi("/");
    renderApiStatusBadge(true, `${rootInfo.app ?? "API"} Connected`);
  } catch (error) {
    console.error("Could not reach my-store API:", error);
    renderApiStatusBadge(false, "API Offline");
  }
}

// ----------------------------------------------------------------------------
// ENTRY POINT (init)
// ----------------------------------------------------------------------------
// Step 1 -> Ping FastAPI `GET /` to verify backend connectivity
// Step 2 -> Update `#api-status` badge in the top navigation bar
// ----------------------------------------------------------------------------
async function init() {
  await checkBackendConnection();
}

init();
