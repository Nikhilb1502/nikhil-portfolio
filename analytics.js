/*
 * Optional privacy-conscious visit statistics via GoatCounter.
 * No data is sent until a site code is configured below.
 * Set SITE_CODE to the code shown in your GoatCounter site URL.
 */
(() => {
  const SITE_CODE = ""; // Example: "nikhilb1502" for nikhilb1502.goatcounter.com
  if (!SITE_CODE) return;

  const counter = document.createElement("script");
  counter.async = true;
  counter.src = "https://gc.zgo.at/count.js";
  counter.dataset.goatcounter = `https://${SITE_CODE}.goatcounter.com/count`;
  document.head.appendChild(counter);
})();
