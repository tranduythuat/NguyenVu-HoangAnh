(function () {
  "use strict";

  var SUPPORTED_LANGS = ["vi", "en"];
  var DEFAULT_LANG = "vi";

  /* =========================================================
   * Translation dictionary
   * Keys map to data-i18n / data-i18n-placeholder attributes.
   * Values can contain simple HTML (span/br/strong) since some
   * source strings already include inline markup.
   * ========================================================= */
  var translations = {
    vi: {
      "hero.coupleName": "Hoàng Anh & Nguyên Vũ",
      "ourstory.subtext": "Chuyện chúng mình",

      "invite.groom_parents": 'Nhà trai: <span class="bold">Ông Vũ Thái Bình - Bà Nguyễn Thị Ngọc Dung</span>',
      "invite.bride_parents": 'Nhà gái: <span class="bold">Cố phụ Huỳnh Lê Hùng - Cố mẫu Nguyễn Thị Như Hoa</span>',
      "invite.text": "TRÂN TRỌNG KÍNH MỜI QUÝ KHÁCH <br />ĐẾN THAM DỰ TIỆC MỪNG LỄ THÀNH HÔN CỦA",
      "invite.wifeName": "Huỳnh Hoàng Anh",
      "invite.husbandName": "Vũ Nguyên Vũ",
      "invite.timeLabel": "VÀO LÚC: 18 GIỜ 00",
      "invite.dayOfWeek": "THỨ BẢY",
      "invite.month": "THÁNG 2",
      "invite.year": "NĂM 2027",
      "invite.lunarDate": "(Tức ngày 22 tháng 01 năm Đinh Mùi)",
      "invite.locationLabel": "Địa điểm",
      "invite.locationName": "Nhà Hàng Côn Sơn",
      "invite.locationAddress": "80 Trần Quốc Thảo, Phường Xuân Hòa, <br> Thành phố Hồ Chí Minh",
      "invite.locationMap": "Bản đồ",
    },
    en: {
      "hero.coupleName": "Nguyen Vu & Hoang Anh",
      "ourstory.subtext": "Our story",
      "invite.groom_parents": "Groom's Family: <span class='bold'>Mr Vu Thai Binh - Mrs Nguyen Thi Ngoc Dung</span>",
      "invite.bride_parents": "Bride's Family: <span class='bold'>Late Mr Huynh Le Hung - Late Mrs Nguyen Thi Nhu Hoa</span>",
      "invite.text": "would be delighted to have you <br />join us in celebrating our wedding",
      "invite.wifeName": "Huynh Hoang Anh",
      "invite.husbandName": "Vu Nguyen Vu",
      "invite.timeLabel": "AT: 6:00 PM",
      "invite.dayOfWeek": "SATURDAY",
      "invite.month": "FEBRUARY",
      "invite.year": "2027",
      "invite.lunarDate": "(On the 22nd day of the 1st lunar month, Year of the Đinh Mui)",
      "invite.locationLabel": "VENUE",
      "invite.locationName": "Con Son Restaurant",
      "invite.locationAddress": "80 Tran Quoc Thao Street, Xuan Hoa Ward, <br> Ho Chi Minh City, Vietnam",
      "invite.locationMap": "MAP",
    }
  };

  var switcherLabels = { vi: "English", en: "Tiếng Việt" };

  function isSupported(lang) {
    return SUPPORTED_LANGS.indexOf(lang) !== -1;
  }

  function getLangFromURL() {
    var params = new URLSearchParams(window.location.search);
    var lang = params.get("lang");
    return isSupported(lang) ? lang : null;
  }

  function updateURL(lang) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.toString());
    } catch (e) {
      /* ignore for very old browsers */
    }
  }

  function applyTranslations(lang) {
    var dict = translations[lang] || translations[DEFAULT_LANG];

    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    var switcher = document.getElementById("langSwitcher");
    if (switcher) {
      switcher.textContent = switcherLabels[lang] || switcherLabels[DEFAULT_LANG];
      switcher.setAttribute("data-current-lang", lang);
    }
  }

  function hidePopup() {
    var overlay = document.getElementById("langOverlay");
    if (overlay) {
      overlay.classList.remove("is-visible");
    }
  }

  function showPopup() {
    var overlay = document.getElementById("langOverlay");
    if (overlay) {
      overlay.classList.add("is-visible");
    }
  }

  function selectLang(lang, options) {
    if (!isSupported(lang)) return;
    var opts = options || {};

    applyTranslations(lang);
    updateURL(lang);
    hidePopup();

    if (!opts.silent) {
      document.dispatchEvent(
        new CustomEvent("langchange", { detail: { lang: lang } })
      );
    }
  }

  function initPopupButtons() {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectLang(btn.getAttribute("data-lang"));
      });
    });
  }

  function initSwitcher() {
    var switcher = document.getElementById("langSwitcher");
    if (!switcher) return;
    switcher.addEventListener("click", function () {
      var current = switcher.getAttribute("data-current-lang") || DEFAULT_LANG;
      var next = current === "vi" ? "en" : "vi";
      selectLang(next);
    });
  }

  function getLangFromHTML() {
    var lang = document.documentElement.getAttribute("lang");
    return isSupported(lang) ? lang : null;
  }

  function init() {
    initPopupButtons();
    initSwitcher();

    var defaultLang = getLangFromHTML() || DEFAULT_LANG;
    var urlLang = getLangFromURL();
    var initialLang = urlLang || defaultLang;

    applyTranslations(initialLang);

    // if (!urlLang && defaultLang === DEFAULT_LANG) {
    //   showPopup();
    // }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
