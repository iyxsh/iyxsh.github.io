(function () {
  "use strict";

  var root = document.documentElement;
  var storageKey = "iyxsh-theme";
  var mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  root.classList.add("js");

  function getStoredTheme() {
    try {
      var value = window.localStorage.getItem(storageKey);
      return value === "light" || value === "dark" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    var themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute("content", theme === "dark" ? "#10191e" : "#f5f2ea");
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(storageKey, theme);
    } catch (error) {
      // The selected theme still applies when storage is unavailable.
    }
  }

  applyTheme(getStoredTheme() || (mediaQuery.matches ? "dark" : "light"));

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) {
      return;
    }

    var label = toggle.querySelector("[data-theme-label]");

    function updateToggle() {
      var isDark = root.getAttribute("data-theme") === "dark";
      var action = isDark ? "浅色" : "深色";
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute("aria-label", "切换到" + action + "主题");
      if (label) {
        label.textContent = action;
      }
    }

    toggle.addEventListener("click", function () {
      var nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      saveTheme(nextTheme);
      updateToggle();
    });

    function followSystemTheme(event) {
      if (!getStoredTheme()) {
        applyTheme(event.matches ? "dark" : "light");
        updateToggle();
      }
    }

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", followSystemTheme);
    } else {
      mediaQuery.addListener(followSystemTheme);
    }

    updateToggle();
  });
})();
