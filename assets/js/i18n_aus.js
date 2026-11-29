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
      "hero.welcome": "WELCOME TO OUR WEDDING",
      "hero.coupleName": "Hoàng Anh & Nguyên Vũ",
      "ourstory.subtext": "Chuyện chúng mình",
      "ourstory.coupleName": "Anh & Vũ",

      "invite.groom_parents": 'Nhà trai: <span class="bold">Ông Vũ Thái Bình - Bà Nguyễn Thị Ngọc Dung</span>',
      "invite.bride_parents": 'Nhà gái: <span class="bold">Cố phụ Huỳnh Lê Hùng - Cố mẫu Nguyễn Thị Như Hoa</span>',
      "invite.text": "TRÂN TRỌNG KÍNH MỜI QUÝ KHÁCH <br />ĐẾN THAM DỰ TIỆC MỪNG LỄ THÀNH HÔN CỦA",
      "invite.wifeName": "Huỳnh Hoàng Anh",
      "invite.husbandName": "Vũ Nguyên Vũ",
      "invite.timeLabel": "VÀO LÚC: 17 GIỜ 30",
      "invite.dayOfWeek": "THỨ BẢY",
      "invite.month": "THÁNG 4",
      "invite.year": "NĂM 2027",
      "invite.lunarDate": "(Tức ngày 18 tháng 03 năm Đinh Mùi)",
      "invite.locationLabel": "Địa điểm",
      "invite.locationName": "Port Melbourne <br> Yacht Club",
      "invite.locationAddress": "Số 38 đường Beach, Port Melbourne, <br> bang Victoria 3207, Úc",
      "invite.locationMap": "Bản đồ",

      "timeline.title": "Timeline",
      "timeline.guestArrival": "Lễ cưới",
      "timeline.dinner": "Tiệc tối và khiêu vũ <br>sẽ diễn ra sau đó",
      "dresscode.title": "Dresscode",
      "dresscode.description": "CHÚNG MÌNH XIN PHÉP GỬI ĐẾN ANH/CHỊ/BẠN <br>BẢNG MÀU GỢI Ý CHO NGÀY VUI NÀY.",
      "dresscode.beige": "BE",
      "dresscode.pink": "Hồng <br>PASTEL",
      "dresscode.green": "Xanh lá",
      "dresscode.brown": "Nâu",
      "album.title": "Album photo",
      "rsvp.title": "Xác nhận tham dự",
      "rsvp.description": "Kính mong Quý khách xác nhận tham dự <strong>trước ngày 23.02.2027</strong>",
      "rsvp.email": "Email: tonyvuicloud@gmail.com",
      "rsvp.phone": "Điện thoại: +61 478 767078 / +84 931488291",
      "rsvp.thanks": "Trân trọng cảm ơn Quý khách",
      "rsvp.attending": "TÔI SẼ THAM DỰ",
      "rsvp.notAttending": "TÔI KHÔNG THỂ THAM DỰ",
      "rsvp.namePlaceholder": "Tên Khách Mời",
      "rsvp.guestCountPlaceholder": "Số Người Đi Kèm",
      "rsvp.messagePlaceholder": "Hãy gửi lời nhắn đến Cô Dâu và Chú Rể nhé!",
      "rsvp.submit": "Xác nhận",
      "ending.title": "Lời cảm ơn <br>đặc biệt",
      "ending.paragraph1": "Chúng con biết rằng, chẳng có hành trình nào thật sự trọn vẹn nếu đi một mình.",
      "ending.paragraph2": "Cảm ơn gia đình hai bên đã luôn yêu thương và thấu hiểu. Cảm ơn bạn bè đã đồng hành, lắng nghe và chia sẻ từng niềm vui nhỏ. Và cảm ơn nhau – vì đã chọn ở lại, cùng nhau trưởng thành, và gìn giữ tình yêu này.",
      "ending.paragraph3": "Ngày hôm ấy sẽ là của chúng con, nhưng niềm vui ấy, xin được chia sẻ chung với tất cả mọi người.",
      "music.label": "Bật nhạc <br>lên nhé",

    },
    en: {
      "hero.welcome": "WELCOME TO OUR WEDDING",
      "hero.coupleName": "Nguyen Vu & Hoang Anh",
      "ourstory.subtext": "Our story",
      "ourstory.coupleName": "Anh & Vu",

      "invite.groom_parents": "Groom's Family: <span class='bold'>Mr Vu Thai Binh - Mrs Nguyen Thi Ngoc Dung</span>",
      "invite.bride_parents": "Bride's Family: <span class='bold'>Late Mr Huynh Le Hung - Late Mrs Nguyen Thi Nhu Hoa</span>",
      "invite.text": "would be delighted to have you <br />join us in celebrating our wedding",
      "invite.wifeName": "Huynh Hoang Anh",
      "invite.husbandName": "Vu Nguyen Vu",
      "invite.timeLabel": "AT: 5:30 PM",
      "invite.dayOfWeek": "SATURDAY",
      "invite.month": "APRIL",
      "invite.year": "2027",
      "invite.lunarDate": "(On the 18nd day of the 3rd lunar month, Year of the Đinh Mui)",
      "invite.locationLabel": "VENUE",
      "invite.locationName": "Port Melbourne <br> Yacht Club",
      "invite.locationAddress": "38 Beach Street, Port Melbourne, <br> Victoria 3207, Australia",
      "invite.locationMap": "MAP",

      "timeline.title": "Timeline",
      "timeline.guestArrival": "Ceremony",
      "timeline.dinner": "Dinner & dancing to follow",
      "dresscode.title": "Dress code",
      "dresscode.description": "WE WOULD LOVE TO SHARE <br>OUR SUGGESTED COLORS FOR THE CELEBRATION.",
      "dresscode.beige": "BEIGE",
      "dresscode.pink": "PASTEL <br>PINK",
      "dresscode.green": "GREEN",
      "dresscode.brown": "BROWN",
      "album.title": "Photo album",
      "rsvp.title": "Attendance Confirmation",
      "rsvp.description": "Please confirm your attendance <strong>by February 23, 2027</strong>",
      "rsvp.email": "Email: tonyvuicloud@gmail.com",
      "rsvp.phone": "Phone: +61 478 767078 / +84 931488291",
      "rsvp.thanks": "Thank you",
      "rsvp.attending": "YES, OF COURSE",
      "rsvp.notAttending": "SORRY, I CANNOT ATTEND",
      "rsvp.namePlaceholder": "Guest name",
      "rsvp.guestCountPlaceholder": "Number of accompanying guests",
      "rsvp.messagePlaceholder": "Send a message to the bride and groom!",
      "rsvp.submit": "Confirm",
      "ending.title": "A special thank you",
      "ending.paragraph1": "We know that no journey is truly complete when traveled alone.",
      "ending.paragraph2": "Thank you to both our families for your love and understanding. Thank you to our friends for being by our side, listening, and sharing every little joy. And thank you to each other—for choosing to stay, grow together, and cherish this love.",
      "ending.paragraph3": "That day will belong to us, and we would love to share its joy with everyone.",
      "music.label": "Turn the <br>music on",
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

    if (urlLang) {
      // Language is chosen via URL param; no popup needed.
      applyTranslations(urlLang);
    } else {
      // No lang param: show the language picker so the visitor can choose.
      applyTranslations(DEFAULT_LANG);
      showPopup();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
