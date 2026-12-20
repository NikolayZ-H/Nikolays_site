(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");
  var year = document.querySelector("[data-year]");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  function setNavOpen(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNavOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setNavOpen(false);
      }
    });
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var id = link.getAttribute("href").slice(1);
      var target = document.getElementById(id);
      if (!target) {
        return;
      }
      event.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      if (history.replaceState) {
        history.replaceState(null, "", "#" + id);
      }
    });
  });


  var languageToggle = document.querySelector("[data-language-toggle]");
  var translations = {
    ru: {
      skip: "К содержанию", menu: "Меню", navLabel: "Разделы", navStudio: "Студия", navGames: "Игры",
      heroLead: "Независимая студия разработки игр. Собираем небольшие миры с ясной формой и собственным характером.",
      heroButton: "К играм", studioEyebrow: "Студия", studioTitle: "Делаем игры",
      studioText: "Northglass придумывает, собирает и выпускает игры. Сначала появляется образ, затем рабочий прототип, и только после этого — публикация, которую можно открыть и скачать.",
      step1Title: "Образ", step1Text: "Знак, настроение и короткое обещание игроку.",
      step2Title: "Прототип", step2Text: "Играбельная версия, в которой уже можно понять характер.",
      step3Title: "Релиз", step3Text: "Сборка, которую можно забрать и запустить.",
      catalogEyebrow: "Каталог", gamesTitle: "Игры",
      gameZAlt1: "Иллюстрация Game Z: светящийся знак над тёмным горизонтом",
      gameZAlt2: "Иллюстрация Game Z: геометрический зал со знаком Z",
      prevGameZ: "Предыдущий кадр Game Z", nextGameZ: "Следующий кадр Game Z",
      gameZText: "Первая опубликованная игра студии. Сборка и материалы проекта лежат в репозитории на GitHub.",
      download: "Скачать",
      driftAlt1: "Иллюстрация Drift Meridian: ночная трасса и след заноса",
      driftAlt2: "Иллюстрация Drift Meridian: дуга меридиана на тёмной карте",
      prevDrift: "Предыдущий кадр Drift Meridian", nextDrift: "Следующий кадр Drift Meridian",
      driftText: "Ночная гонка вдоль светящегося меридиана. Проект в разработке, сборка ещё не опубликована.",
      lanternAlt1: "Иллюстрация Lantern Circuit: фонари на тёмной схеме",
      lanternAlt2: "Иллюстрация Lantern Circuit: цепочка зажжённых фонарей",
      prevLantern: "Предыдущий кадр Lantern Circuit", nextLantern: "Следующий кадр Lantern Circuit",
      lanternText: "Головоломка, в которой фонари замыкают цепь света. Проект в разработке, сборка ещё не опубликована.",
      comingSoon: "Скоро", footer: "Northglass · Nikolay's Site"
    },
    en: {
      skip: "Skip to content", menu: "Menu", navLabel: "Sections", navStudio: "Studio", navGames: "Games",
      heroLead: "An independent game development studio. We build small worlds with a clear shape and a character of their own.",
      heroButton: "Explore games", studioEyebrow: "Studio", studioTitle: "We make games",
      studioText: "Northglass conceives, builds, and releases games. First comes an idea, then a working prototype, and only after that a release you can open and download.",
      step1Title: "Concept", step1Text: "A symbol, a mood, and a concise promise to the player.",
      step2Title: "Prototype", step2Text: "A playable version that already conveys the game's character.",
      step3Title: "Release", step3Text: "A build you can download and launch.",
      catalogEyebrow: "Catalog", gamesTitle: "Games",
      gameZAlt1: "Game Z artwork: a glowing symbol above a dark horizon",
      gameZAlt2: "Game Z artwork: a geometric hall with a Z symbol",
      prevGameZ: "Previous Game Z image", nextGameZ: "Next Game Z image",
      gameZText: "The studio's first published game. The build and project materials are available in the GitHub repository.",
      download: "Download",
      driftAlt1: "Drift Meridian artwork: a night track and a drift trail",
      driftAlt2: "Drift Meridian artwork: a meridian arc on a dark map",
      prevDrift: "Previous Drift Meridian image", nextDrift: "Next Drift Meridian image",
      driftText: "A night race along a glowing meridian. The project is in development and a build has not been released yet.",
      lanternAlt1: "Lantern Circuit artwork: lanterns on a dark schematic",
      lanternAlt2: "Lantern Circuit artwork: a chain of glowing lanterns",
      prevLantern: "Previous Lantern Circuit image", nextLantern: "Next Lantern Circuit image",
      lanternText: "A puzzle where lanterns complete a circuit of light. The project is in development and a build has not been released yet.",
      comingSoon: "Coming soon", footer: "Northglass · Nikolay's Site"
    }
  };

  function setLanguage(language) {
    var dictionary = translations[language];
    if (!dictionary) return;

    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      var key = element.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
        element.textContent = dictionary[key];
      }
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (element) {
      element.getAttribute("data-i18n-attr").split(",").forEach(function (entry) {
        var pair = entry.split(":");
        var attribute = pair[0];
        var key = pair[1];
        if (dictionary[key]) element.setAttribute(attribute, dictionary[key]);
      });
    });

    document.title = language === "ru" ? "Nikolay's Site — Northglass" : "Nikolay's Site — Northglass";
    var description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = language === "ru"
        ? "Northglass — независимая студия разработки игр. Nikolay's Site."
        : "Northglass is an independent game development studio. Nikolay's Site.";
    }

    if (languageToggle) {
      languageToggle.textContent = language === "ru" ? "EN" : "RU";
      languageToggle.setAttribute("aria-label", language === "ru" ? "Switch language to English" : "Переключить язык на русский");
    }
    try { localStorage.setItem("northglass-language", language); } catch (error) {}
  }

  if (languageToggle) {
    languageToggle.addEventListener("click", function () {
      setLanguage(document.documentElement.lang === "ru" ? "en" : "ru");
    });
  }

  var initialLanguage = "ru";
  try {
    var savedLanguage = localStorage.getItem("northglass-language");
    if (savedLanguage === "ru" || savedLanguage === "en") initialLanguage = savedLanguage;
  } catch (error) {}
  setLanguage(initialLanguage);

  document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
    var slides = Array.prototype.slice.call(gallery.querySelectorAll(".slide"));
    var status = gallery.querySelector(".gallery-status");
    var index = 0;

    function show(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach(function (slide, slideIndex) {
        slide.hidden = slideIndex !== index;
      });
      if (status) {
        status.textContent = index + 1 + " / " + slides.length;
      }
    }

    gallery.querySelector("[data-prev]").addEventListener("click", function () {
      show(index - 1);
    });
    gallery.querySelector("[data-next]").addEventListener("click", function () {
      show(index + 1);
    });
  });
})();
