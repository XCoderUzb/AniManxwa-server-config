(function () {
  var previous = window.ANIMANXWA_API;
  window.ANIMANXWA_API = "https://animanxwa-server-dloj.onrender.com";
  var api = window.ANIMANXWA_API;
  try { localStorage.setItem("ax_api", api); } catch (e) {}

  if (location.hostname === "server.zerion.uz") {
    var label = document.getElementById("api-url");
    if (label) label.textContent = api;
  }

  if (previous && previous !== api) {
    if (location.hostname !== "server.zerion.uz") location.reload();
  }

  var state = window.__ANIMANXWA_API_STATE || { lastCheck: Date.now(), busy: false };
  window.__ANIMANXWA_API_STATE = state;
  var scriptUrl = document.currentScript.src.split("?")[0];
  var refresh = function () {
    if (state.busy) return;
    state.busy = true;
    state.lastCheck = Date.now();
    var script = document.createElement("script");
    script.src = scriptUrl + "?t=" + state.lastCheck;
    script.onload = script.onerror = function () {
      state.busy = false;
      script.remove();
    };
    document.head.appendChild(script);
  };

  clearInterval(state.timer);
  state.timer = setInterval(refresh, 600000);
  if (!state.onVisibility) {
    state.onVisibility = function () {
      if (!document.hidden && Date.now() - state.lastCheck >= 600000) refresh();
    };
    document.addEventListener("visibilitychange", state.onVisibility);
  }
})();
