// Where the co-signature pages find the API. Edit after deploying the Worker.
(function () {
  var local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  window.COSIGN = local
    ? {
        api: "http://localhost:8787",
        // Cloudflare's published test site key: always passes, local use only.
        turnstileSiteKey: "1x00000000000000000000AA",
      }
    : {
        api: "https://cosign-api.cosign-api.workers.dev",
        turnstileSiteKey: "0x4AAAAAAGxu7BKYV9L3NP6D",
      };
})();
