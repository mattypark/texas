/* PostHog page analytics: visitors, page views, referrers, clicks, time on
 * page. Reports into the one PostHog project all of Matthew's sites share.
 * Off until HOUSE_RUN_CONFIG.posthogKey is set in config.js (a public,
 * write-only key; fine to ship). Loads through /ingest, which vercel.json
 * rewrites to PostHog, so ad blockers don't drop it. No session replay.
 *
 * This is PostHog's loader snippet written out long-hand: init() is queued
 * on a stub, and array.js picks the queue up when it arrives.
 */
(function () {
  var key = (window.HOUSE_RUN_CONFIG || {}).posthogKey;
  if (!key || window.posthog) return;

  var stub = [];
  stub._i = [];
  stub.__SV = 1;
  stub.init = function (token, config, name) {
    stub._i.push([token, config, name]);
  };
  window.posthog = stub;

  stub.init(key, {
    api_host: "/ingest",
    ui_host: "https://us.posthog.com",
    capture_pageleave: true,
    person_profiles: "identified_only",
    persistence: "localStorage",
    disable_session_recording: true,
  });

  var script = document.createElement("script");
  script.async = true;
  script.src = "/ingest/static/array.js";
  document.head.appendChild(script);
})();
