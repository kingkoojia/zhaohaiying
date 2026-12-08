(function () {
  "use strict";

  var loaded = false;

  function appendScript(id, src, attributes) {
    if (document.getElementById(id)) return;
    var script = document.createElement("script");
    script.id = id;
    script.async = true;
    script.src = src;
    Object.keys(attributes || {}).forEach(function (name) {
      script.setAttribute(name, attributes[name]);
    });
    document.head.appendChild(script);
  }

  function loadThirdPartyAnalytics() {
    if (loaded) return;
    loaded = true;

    appendScript(
      "ga-deferred-script",
      "https://www.googletagmanager.com/gtag/js?id=G-QZ7BL887VY"
    );

    if (window.__zhLoadBaidu === true) {
      appendScript(
        "baidu-deferred-script",
        "https://hm.baidu.com/hm.js?2d1b3f275c4f5e0b31b465676034a09f"
      );
    }

    if (window.__zhLoadAhrefs === true) {
      appendScript(
        "ahrefs-deferred-script",
        "https://analytics.ahrefs.com/analytics.js",
        { "data-key": "Af80IqN3BOo7avSGm2vZsA" }
      );
    }
  }

  function scheduleAnalytics() {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(loadThirdPartyAnalytics, { timeout: 2000 });
    } else {
      window.setTimeout(loadThirdPartyAnalytics, 300);
    }
  }

  if (document.readyState === "complete") {
    scheduleAnalytics();
  } else {
    window.addEventListener("load", scheduleAnalytics, { once: true });
  }
})();
