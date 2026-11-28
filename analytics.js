(() => {
  // Add the public GoatCounter site code here to enable privacy-conscious visit counts.
  // Example: if your site is nikhil.goatcounter.com, use "nikhil".
  const SITE_CODE = "";
  if (!SITE_CODE) return;

  const counter = document.createElement("script");
  counter.async = true;
  counter.src = "https://gc.zgo.at/count.js";
  counter.dataset.goatcounter = `https://${SITE_CODE}.goatcounter.com/count`;
  document.head.appendChild(counter);
})();
