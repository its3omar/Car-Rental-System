// src/mocks/api.js
// Shared utilities for all mock API modules.

const SIMULATED_DELAY_MS = 400;

/** Wraps a value in an async result that mimics the backend's ServiceResult shape */
export const ok = (data) =>
  new Promise((resolve) =>
    setTimeout(() => resolve({ success: true, data }), SIMULATED_DELAY_MS)
  );

export const fail = (message, status = 400) =>
  new Promise((resolve) =>
    setTimeout(
      () => resolve({ success: false, message, status }),
      SIMULATED_DELAY_MS
    )
  );
