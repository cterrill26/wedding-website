(function () {
  "use strict";

  /* ---- Password gate ---- */
  var GATE_KEY = "acw-site-unlocked";
  var GATE_PASSWORD = "brooklyn";
  var gate = document.getElementById("site-gate");

  if (gate) {
    if (window.localStorage.getItem(GATE_KEY) === "true") {
      gate.classList.add("is-hidden");
    } else {
      var gateForm = document.getElementById("gate-form");
      var gateInput = document.getElementById("gate-password");
      var gateError = document.getElementById("gate-error");

      gateForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (gateInput.value.trim().toLowerCase() === GATE_PASSWORD) {
          window.localStorage.setItem(GATE_KEY, "true");
          gate.classList.add("is-hidden");
        } else {
          gateError.hidden = false;
          gateInput.value = "";
          gateInput.focus();
        }
      });
    }
  }

  /* ---- Mobile nav toggle ---- */
  var toggle = document.querySelector(".nav-menu-toggle");
  var panel = document.querySelector(".mobile-nav-panel");

  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      var isOpen = panel.classList.toggle("is-open");
      document.body.classList.toggle("nav-open", isOpen);
      toggle.textContent = isOpen ? "CLOSE" : "MENU";
    });

    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        panel.classList.remove("is-open");
        document.body.classList.remove("nav-open");
        toggle.textContent = "MENU";
      });
    });
  }

  /* ---- Nav shadow on scroll ---- */
  var nav = document.querySelector(".site-nav");
  if (nav) {
    var updateNavShadow = function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    updateNavShadow();
    window.addEventListener("scroll", updateNavShadow, { passive: true });
  }

  /* ---- Custom foreground / background parallax ----
     Layers carry data-parallax-speed: a multiplier applied to how far
     the layer travels relative to normal scroll. <1 = slower (background),
     >1 = faster (foreground). Values are relative to the layer's own
     position on screen so the effect stays subtle and centered. */
  var parallaxLayers = Array.prototype.slice.call(
    document.querySelectorAll("[data-parallax-speed]")
  );

  if (parallaxLayers.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var ticking = false;

    var applyParallax = function () {
      var viewportH = window.innerHeight;

      parallaxLayers.forEach(function (layer) {
        var speed = parseFloat(layer.getAttribute("data-parallax-speed")) || 0;
        var rect = layer.parentElement.getBoundingClientRect();
        var centerOffset = rect.top + rect.height / 2 - viewportH / 2;
        var translate = centerOffset * speed * -1;
        layer.style.transform = "translate3d(0, " + translate.toFixed(1) + "px, 0)";
      });

      ticking = false;
    };

    var onScroll = function () {
      if (!ticking) {
        window.requestAnimationFrame(applyParallax);
        ticking = true;
      }
    };

    applyParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
  }

  /* ---- Spark burst on click, anywhere in the main banner ---- */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var heroBanner = document.querySelector(".home-header");

  if (heroBanner && !reduceMotion) {
    heroBanner.addEventListener("click", function (e) {
      var rect = heroBanner.getBoundingClientRect();
      var originX = e.clientX - rect.left;
      var originY = e.clientY - rect.top;
      var sparkCount = 14;

      for (var i = 0; i < sparkCount; i++) {
        var angle = (Math.PI * 2 * i) / sparkCount + Math.random() * 0.3;
        var distance = 50 + Math.random() * 70;
        var spark = document.createElement("span");
        spark.className = "hero-spark";
        spark.style.left = originX + "px";
        spark.style.top = originY + "px";
        spark.style.setProperty("--dx", (Math.cos(angle) * distance).toFixed(1) + "px");
        spark.style.setProperty("--dy", (Math.sin(angle) * distance).toFixed(1) + "px");
        spark.addEventListener("animationend", function () {
          this.remove();
        });
        heroBanner.appendChild(spark);
      }
    });
  }

  /* ---- Journey map scroll animation ----
     13 keyframes picked from the original animation at points of highest
     visual change, drawn to a canvas. The section scrolls normally (no
     pinning/freezing) — the frame shown just tracks how far the section
     has traveled through the viewport. The last frame loads first as an
     immediate static fallback, and is also the final state left in place
     for prefers-reduced-motion instead of wiring up the scroll listener. */
  var journeySection = document.querySelector(".journey");
  var journeyCanvas = document.querySelector(".journey__canvas");

  if (journeySection && journeyCanvas) {
    var journeyCtx = journeyCanvas.getContext("2d");
    var journeyFrameUrls = [
      "assets/images/journey/frame-00.jpg",
      "assets/images/journey/frame-01.jpg",
      "assets/images/journey/frame-02.jpg",
      "assets/images/journey/frame-03.jpg",
      "assets/images/journey/frame-04.jpg",
      "assets/images/journey/frame-05.jpg",
      "assets/images/journey/frame-06.jpg",
      "assets/images/journey/frame-07.jpg",
      "assets/images/journey/frame-08.jpg",
      "assets/images/journey/frame-09.jpg",
      "assets/images/journey/frame-10.jpg"
    ];
    var journeyImages = [];
    var journeyCurrentFrame = -1;
    var journeyTicking = false;

    var drawJourneyFrame = function (index) {
      var img = journeyImages[index];
      if (!img || index === journeyCurrentFrame) {
        return;
      }
      journeyCurrentFrame = index;
      if (journeyCanvas.width !== img.naturalWidth) {
        journeyCanvas.width = img.naturalWidth;
        journeyCanvas.height = img.naturalHeight;
      }
      journeyCtx.clearRect(0, 0, journeyCanvas.width, journeyCanvas.height);
      journeyCtx.drawImage(img, 0, 0);
    };

    var JOURNEY_START_AT = 0.25;
    var JOURNEY_FINISH_AT = 0.65;

    var onJourneyScroll = function () {
      var rect = journeySection.getBoundingClientRect();
      var viewportH = window.innerHeight;
      var span = viewportH + rect.height;
      var rawProgress = Math.min(1, Math.max(0, (viewportH - rect.top) / span));
      var progress = Math.min(1, Math.max(0, (rawProgress - JOURNEY_START_AT) / (JOURNEY_FINISH_AT - JOURNEY_START_AT)));
      drawJourneyFrame(Math.round(progress * (journeyFrameUrls.length - 1)));
      journeyTicking = false;
    };

    var requestJourneyUpdate = function () {
      if (!journeyTicking) {
        window.requestAnimationFrame(onJourneyScroll);
        journeyTicking = true;
      }
    };

    var lastFrame = new Image();
    lastFrame.onload = function () {
      var lastIndex = journeyFrameUrls.length - 1;
      journeyImages[lastIndex] = lastFrame;
      journeyCurrentFrame = lastIndex;
      journeyCanvas.width = lastFrame.naturalWidth;
      journeyCanvas.height = lastFrame.naturalHeight;
      journeyCtx.drawImage(lastFrame, 0, 0);

      if (!reduceMotion) {
        journeyFrameUrls.forEach(function (url, i) {
          if (i === lastIndex) {
            return;
          }
          var img = new Image();
          img.onload = function () {
            journeyImages[i] = img;
          };
          img.src = url;
        });
        journeyCurrentFrame = -1;
        onJourneyScroll();
        window.addEventListener("scroll", requestJourneyUpdate, { passive: true });
        window.addEventListener("resize", requestJourneyUpdate);
      }
    };
    lastFrame.src = journeyFrameUrls[journeyFrameUrls.length - 1];
  }

  /* ---- Gallery lightbox ---- */
  var galleryImgs = Array.prototype.slice.call(
    document.querySelectorAll(".gallery__grid img")
  );
  var lightbox = document.getElementById("gallery-lightbox");

  if (galleryImgs.length && lightbox) {
    var lightboxImage = lightbox.querySelector(".lightbox__image");
    var lightboxIndex = 0;

    var showImage = function (index) {
      lightboxIndex = (index + galleryImgs.length) % galleryImgs.length;
      var img = galleryImgs[lightboxIndex];
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;
    };

    var openLightbox = function (index) {
      showImage(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
    };

    var closeLightbox = function () {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
    };

    galleryImgs.forEach(function (img, index) {
      img.addEventListener("click", function () {
        openLightbox(index);
      });
    });

    lightbox.querySelector(".lightbox__nav--prev").addEventListener("click", function () {
      showImage(lightboxIndex - 1);
    });
    lightbox.querySelector(".lightbox__nav--next").addEventListener("click", function () {
      showImage(lightboxIndex + 1);
    });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) {
        return;
      }
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        showImage(lightboxIndex - 1);
      } else if (e.key === "ArrowRight") {
        showImage(lightboxIndex + 1);
      }
    });
  }

})();
