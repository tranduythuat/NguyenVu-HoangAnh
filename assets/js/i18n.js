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
      "ourstory.text": `<p>Là mối tình đầu, là giấc mơ năm ấy.</p>
        <p> Mười năm trước, cô ấy là mối tình đầu, cũng là người con gái trong mơ của tôi từ những năm tháng còn ngồi
            trên ghế nhà
            trường.</p>
          <p>Tình yêu tuổi trẻ khi ấy bắt đầu bằng những rung động đầu đời, những buổi hẹn hò giản dị và bao nhiêu kỷ
            niệm giận hơn
            của những năm tháng thanh xuân. Rồi chúng tôi lạc mất nhau, mỗi người đi qua những chặng đường riêng.</p>
          <p>Mười năm sau, khi may mắn tìm lại được nhau. Những cảm xúc năm ấy không chỉ vẹn nguyên mà còn sâu sắc hơn
            nữa. Vì cả hai
            đã trưởng thành hơn, lần này, chúng tôi chọn ở lại bên nhau.
          </p>
          <p>
            Hôm nay, khi hai cái tên Nguyên Vũ và Hoàng Anh được viết cạnh nhau trên tấm thiệp cưới, tôi biết giấc mơ
            mười năm trước
            của mình sắp trở thành hiện thực.
          </p>
          <p>
            Và sau tất cả, người con gái trong mơ năm ấy, cuối cùng cũng là người tôi được nắm tay đi cùng suốt cuộc
            đời.
          </p>`,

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

      "timeline.title": "Timeline",
      "timeline.vows": "Lễ Vows",
      "timeline.guestArrival": "Đón khách",
      "timeline.wedding": "Lễ cưới",
      "dresscode.title": "Dresscode",
      "dresscode.description": "CHÚNG MÌNH XIN PHÉP GỬI ĐẾN ANH/CHỊ/BẠN <br>BẢNG MÀU GỢI Ý CHO NGÀY VUI NÀY.",

      "dresscode.xanh_khoi": "Xanh khói",
      "dresscode.kem_be": "Kem be",
      "dresscode.hong_phan": "Hồng phấn",
      "dresscode.do_cherry": "Đỏ cherry",
      "dresscode.nau_espresso": "Nâu espresso",
      "dresscode.xanh_olive": "Xanh olive",

      "album.title": "Album photo",
      "rsvp.title": "Xác nhận tham dự",
      "rsvp.description": "Kính mong Quý khách xác nhận tham dự <strong>trước ngày 10.01.2027</strong>",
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
      "ourstory.text": `
            <p>
              A Dream Ten Years in the Making
            </p>
            <p>
              Some dreams never really leave us. They simply wait for the right moment to come true.
            </p>
            <p>
              Ten years ago, I fell in love with Hoang Anh. She was my first love, the girl who made my heart race and
              the simplest
              moments feel extraordinary. To the boy I was back then, she was everything I had ever dreamed of.
            </p>
            <p>
              Life eventually took us down different paths, and for a while, our story seemed to have ended.
              But perhaps some stories are simply too beautiful to remain unfinished.
            </p>
            <p>
              Ten years later, we found our way back to each other. Older, wiser, and with a love deeper than before,
              this time, we
              chose forever.
              Today, seeing our names side by side on our wedding invitation, I can't help but think of the boy I was
              ten years ago.
            </p>
            <p>
              If only he could see us now.
            </p>

            <p>
              The girl who once lived in his dreams is about to become my wife.
              My first love. My once-upon-a-time dream. And now, my forever.
            </p>
      `,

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

      "timeline.title": "Timeline",
      "timeline.vows": "Vows",
      "timeline.guestArrival": "Welcoming",
      "timeline.wedding": "Wedding Ceremony",
      "dresscode.title": "Dress code",
      "dresscode.description": "WE WOULD LOVE TO SHARE <br>OUR SUGGESTED COLORS FOR THE CELEBRATION.",

      "dresscode.xanh_khoi": "Smoky Blue",
      "dresscode.kem_be": "Cream Beige",
      "dresscode.hong_phan": "Blush Pink",
      "dresscode.do_cherry": "Cherry Red",
      "dresscode.nau_espresso": "Espresso Brown",
      "dresscode.xanh_olive": "Olive Green",

      "album.title": "Photo album",
      "rsvp.title": "Attendance Confirmation",
      "rsvp.description": "Please confirm your attendance <strong>by January 10, 2027</strong>",
      "rsvp.email": "Email: tonyvuicloud@gmail.com",
      "rsvp.phone": "Phone: +61 478 767078 / +84 931488291",
      "rsvp.thanks": "Thank you",
      "rsvp.attending": "YES, OF COURSE",
      "rsvp.notAttending": "SORRY, I CANNOT ATTEND",
      "rsvp.namePlaceholder": "Guest name",
      "rsvp.guestCountPlaceholder": "Number of accompanying guests",
      "rsvp.messagePlaceholder": "Send a message to the bride and groom!",
      "rsvp.submit": "Confirm",
      "ending.title": "A special <br> thank you",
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
