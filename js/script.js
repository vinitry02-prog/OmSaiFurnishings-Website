document.addEventListener('DOMContentLoaded', function () {

  /* ---------------- Preloader ---------------- */
  var preloader = document.getElementById('preloader');
  window.addEventListener('load', function () {
    setTimeout(function () { preloader.classList.add('hide'); }, 350);
  });
  // Fallback in case 'load' is slow to fire for the user
  setTimeout(function () { preloader.classList.add('hide'); }, 2500);

  /* ---------------- Footer year ---------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- Sticky header + scrollspy ---------------- */
  var header = document.getElementById('siteHeader');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var sections = navLinks
    .map(function (l) { return document.querySelector(l.getAttribute('href')); })
    .filter(Boolean);

  function onScroll() {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');

    var backBtn = document.getElementById('backToTop');
    if (backBtn) {
      if (window.scrollY > 600) backBtn.classList.add('show');
      else backBtn.classList.remove('show');
    }

    var scrollPos = window.scrollY + 140;
    var current = null;
    sections.forEach(function (sec) {
      if (sec && sec.offsetTop <= scrollPos) current = sec;
    });
    navLinks.forEach(function (l) {
      l.classList.toggle('active', current && l.getAttribute('href') === '#' + current.id);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Mobile nav toggle ---------------- */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      var open = mainNav.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.forEach(function (l) {
      l.addEventListener('click', function () {
        mainNav.classList.remove('open');
        navToggle.classList.remove('open');
      });
    });
  }

  /* ---------------- Back to top ---------------- */
  var backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------- Scroll reveal ---------------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------------- Gallery data + render ---------------- */
  var galleryData = [
    { src: 'sofa/sofa-4.jpg', cat: 'sofa', caption: 'Grey fabric L-shape sectional' },
    { src: 'sofa/sofa-8.jpg', cat: 'sofa', caption: 'Tufted wingback sofa' },
    { src: 'bed/bed-1.jpg', cat: 'bed', caption: 'Round tufted velvet bed' },
    { src: 'sofa/sofa-13.jpg', cat: 'sofa', caption: 'Maroon quilted sectional with ottomans' },
    { src: 'bed/bed-4.jpg', cat: 'bed', caption: 'Upholstered platform bed, bedroom suite' },
    { src: 'sofa/sofa-1.jpg', cat: 'sofa', caption: 'Curved fabric sofa set' },
    { src: 'sofa/sofa-9.jpg', cat: 'sofa', caption: 'Leatherette corner sofa' },
    { src: 'bed/bed-2.jpg', cat: 'bed', caption: 'Panel headboard bed, warm tones' },
    { src: 'sofa/sofa-2.jpg', cat: 'sofa', caption: 'Classic three-seater sofa' },
    { src: 'sofa/sofa-10.jpg', cat: 'sofa', caption: 'Modern L-shape, box room fit' },
    { src: 'bed/bed-5.jpg', cat: 'bed', caption: 'Storage bed with side tables' },
    { src: 'sofa/sofa-3.jpg', cat: 'sofa', caption: 'Compact sofa for small living rooms' },
    { src: 'sofa/sofa-11.jpg', cat: 'sofa', caption: 'Premium fabric sectional, bay window fit' },
    { src: 'bed/bed-3.jpg', cat: 'bed', caption: 'Bedroom set with matching wardrobe' },
    { src: 'sofa/sofa-5.jpg', cat: 'sofa', caption: 'Two-tone leatherette sofa' },
    { src: 'sofa/sofa-6.jpg', cat: 'sofa', caption: 'Beige fabric family sofa' },
    { src: 'sofa/sofa-7.jpg', cat: 'sofa', caption: 'Formal sitting-room sofa set' },
    { src: 'sofa/sofa-12.jpg', cat: 'sofa', caption: 'Contemporary sectional, statement cushions' },
    { src: 'sofa/sofa-14.png', cat: 'sofa', caption: 'Blue L-shape sectional with ottomans' },
    { src: 'sofa/sofa-15.png', cat: 'sofa', caption: 'Blush pink sectional sofa' },
    { src: 'sofa/sofa-16.png', cat: 'sofa', caption: 'Cream tufted sectional with ottomans' },
    { src: 'sofa/sofa-17.png', cat: 'sofa', caption: 'Grey L-shape sofa set' },
    { src: 'sofa/sofa-18.png', cat: 'sofa', caption: 'Two-tone sofa with patterned cushions' },
    { src: 'sofa/sofa-19.png', cat: 'sofa', caption: 'Blue sectional with matching ottomans' },
    { src: 'sofa/sofa-20.png', cat: 'sofa', caption: 'Pink curved sofa set' },
    { src: 'sofa/sofa-21.png', cat: 'sofa', caption: 'Mint sectional with ottomans' },
    { src: 'sofa/sofa-22.png', cat: 'sofa', caption: 'Beige sectional with centre table' },
    { src: 'sofa/sofa-23.png', cat: 'sofa', caption: 'Cream sectional with coffee table' },
    { src: 'sofa/sofa-24.png', cat: 'sofa', caption: 'Black sectional sofa set' },
    { src: 'sofa/sofa-25.png', cat: 'sofa', caption: 'Brown & beige two-tone sofa' },
    { src: 'sofa/sofa-26.jpeg', cat: 'sofa', caption: 'Brown leatherette sectional' },
    { src: 'sofa/sofa-27.png', cat: 'sofa', caption: 'Brown leatherette L-shape sofa' },
    { src: 'sofa/sofa-28.png', cat: 'sofa', caption: 'Black sectional with round ottomans' },
    { src: 'sofa/sofa-29.png', cat: 'sofa', caption: 'Cream sectional with chaise' },
    { src: 'sofa/sofa-30.png', cat: 'sofa', caption: 'Blue & beige sectional sofa' },
    { src: 'sofa/sofa-31.jpeg', cat: 'sofa', caption: 'Blue curved sofa with centre table' },
    { src: 'sofa/sofa-32.png', cat: 'sofa', caption: 'Cream sectional with ottomans' },
    { src: 'sofa/sofa-33.jpeg', cat: 'sofa', caption: 'Maroon sectional with ottomans' },
    { src: 'sofa/sofa-34.jpeg', cat: 'sofa', caption: 'Beige sectional, layered cushions' }
  ];

  var galleryGrid = document.getElementById('galleryGrid');
  if (galleryGrid) {
    galleryGrid.innerHTML = galleryData.map(function (item, i) {
      return '<div class="gallery-item" data-cat="' + item.cat + '" data-index="' + i + '">' +
        '<img src="' + item.src + '" alt="' + item.caption + ' — Om Sai Furnishings, Uttam Nagar Delhi" loading="lazy">' +
        '<div class="gallery-item-overlay"><span>' + item.caption + '</span></div>' +
        '</div>';
    }).join('');
  }

  /* ---------------- Gallery filter ---------------- */
  var tabs = document.querySelectorAll('.swatch-tab');
  var items = document.querySelectorAll('.gallery-item');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      var filter = tab.getAttribute('data-filter');
      document.querySelectorAll('.gallery-item').forEach(function (item) {
        var show = filter === 'all' || item.getAttribute('data-cat') === filter;
        item.classList.toggle('hidden-item', !show);
      });
    });
  });

  /* ---------------- Lightbox ---------------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var currentIndex = 0;

  function openLightbox(index) {
    var visibleItems = Array.prototype.slice.call(document.querySelectorAll('.gallery-item:not(.hidden-item)'));
    var realIndex = galleryData.findIndex(function (d, i) { return i === index; });
    currentIndex = realIndex;
    showLightbox();
  }

  var floatGallery = document.getElementById('floatGallery');
  if (floatGallery) {
    floatGallery.addEventListener('click', function () {
      openBook();
    });
  }

  /* ---------------- Interactive Flip-Book Gallery ---------------- */
  var bookOverlay = document.getElementById('bookOverlay');
  var bookPageEl = document.getElementById('bookPage');
  var bookCounter = document.getElementById('bookCounter');
  var bookPrevBtn = document.getElementById('bookPrev');
  var bookNextBtn = document.getElementById('bookNext');
  var bookCloseBtn = document.getElementById('bookClose');
  var bookPages = [];
  for (var bp = 0; bp < galleryData.length; bp += 2) {
    bookPages.push(galleryData.slice(bp, bp + 2));
  }
  var bookIndex = 0;
  var bookAnimating = false;

  function bookCardHTML(item) {
    if (!item) return '<div class="book-card"></div>';
    var isSofa = item.cat === 'sofa';
    var detail = isSofa
      ? 'Framed, foamed and upholstered by hand to your room\u2019s exact size. Choose your own fabric, colour and cushioning.'
      : 'Custom-built to your bedroom\u2019s size and finish, in the wood tone and upholstery of your choice.';
    var waText = encodeURIComponent('Hi Om Sai Furnishings, I liked this design (' + item.caption + ') \u2014 can you tell me more?');
    return '<div class="book-card">' +
      '<div class="book-card-img"><img src="' + item.src + '" alt="' + item.caption + '" loading="lazy"></div>' +
      '<div class="book-card-info">' +
      '<h4>' + item.caption + '</h4>' +
      '<p>' + detail + '</p>' +
      '<a class="book-card-cta" href="https://wa.me/918510009791?text=' + waText + '" target="_blank" rel="noopener">Ask About This Design \u2192</a>' +
      '</div></div>';
  }

  function renderBookPage() {
    var pair = bookPages[bookIndex] || [];
    bookPageEl.innerHTML = bookCardHTML(pair[0]) + bookCardHTML(pair[1]);
    bookCounter.textContent = 'Page ' + (bookIndex + 1) + ' of ' + bookPages.length;
  }

  function openBook() {
    bookIndex = 0;
    renderBookPage();
    bookOverlay.classList.add('open');
    bookOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeBook() {
    bookOverlay.classList.remove('open');
    bookOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function flipBook(dir) {
    if (bookAnimating || bookPages.length < 2) return;
    var nextIndex = bookIndex + (dir === 'next' ? 1 : -1);
    if (nextIndex < 0 || nextIndex >= bookPages.length) return;
    bookAnimating = true;
    var animClass = dir === 'next' ? 'flip-next' : 'flip-prev';
    bookPageEl.classList.add(animClass);
    setTimeout(function () {
      bookIndex = nextIndex;
      renderBookPage();
    }, 300);
    setTimeout(function () {
      bookPageEl.classList.remove(animClass);
      bookAnimating = false;
    }, 600);
  }

  if (bookPrevBtn) bookPrevBtn.addEventListener('click', function () { flipBook('prev'); });
  if (bookNextBtn) bookNextBtn.addEventListener('click', function () { flipBook('next'); });
  if (bookCloseBtn) bookCloseBtn.addEventListener('click', closeBook);
  if (bookOverlay) {
    bookOverlay.addEventListener('click', function (e) {
      if (e.target === bookOverlay) closeBook();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (!bookOverlay || !bookOverlay.classList.contains('open')) return;
    if (e.key === 'Escape') closeBook();
    if (e.key === 'ArrowRight') flipBook('next');
    if (e.key === 'ArrowLeft') flipBook('prev');
  });
  // Swipe support for mobile
  var bookTouchStartX = 0;
  if (document.getElementById('book')) {
    document.getElementById('book').addEventListener('touchstart', function (e) {
      bookTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    document.getElementById('book').addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].screenX - bookTouchStartX;
      if (Math.abs(dx) > 40) flipBook(dx < 0 ? 'next' : 'prev');
    }, { passive: true });
  }
  function showLightbox() {
    var item = galleryData[currentIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  document.addEventListener('click', function (e) {
    var galItem = e.target.closest('.gallery-item');
    if (galItem) {
      currentIndex = parseInt(galItem.getAttribute('data-index'), 10);
      showLightbox();
    }
  });
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.getElementById('lightboxPrev').addEventListener('click', function () {
    currentIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
    showLightbox();
  });
  document.getElementById('lightboxNext').addEventListener('click', function () {
    currentIndex = (currentIndex + 1) % galleryData.length;
    showLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') document.getElementById('lightboxNext').click();
    if (e.key === 'ArrowLeft') document.getElementById('lightboxPrev').click();
  });

  /* ---------------- Craftsmanship video preview (muted, in-card) ---------------- */
  var craftCards = Array.prototype.slice.call(document.querySelectorAll('.craft-card'));
  var reelSources = craftCards.map(function (card) {
    var v = card.querySelector('video');
    var tag = card.querySelector('.craft-tag');
    return { src: v.getAttribute('src').split('#')[0], caption: tag ? tag.textContent : '' };
  });

  /* Rail prev/next arrow buttons — scroll the row like a slider */
  var craftRail = document.getElementById('craftRail');
  var craftRailPrev = document.getElementById('craftRailPrev');
  var craftRailNext = document.getElementById('craftRailNext');
  if (craftRail && craftRailPrev && craftRailNext) {
    function railStep() {
      var card = craftRail.querySelector('.craft-card');
      var cardWidth = card ? card.getBoundingClientRect().width : 230;
      var gap = 18;
      return Math.round((cardWidth + gap) * 2); // scroll ~2 cards per click
    }
    function updateRailNavState() {
      var maxScroll = craftRail.scrollWidth - craftRail.clientWidth - 2;
      craftRailPrev.disabled = craftRail.scrollLeft <= 2;
      craftRailNext.disabled = craftRail.scrollLeft >= maxScroll;
    }
    craftRailPrev.addEventListener('click', function () {
      craftRail.scrollBy({ left: -railStep(), behavior: 'smooth' });
    });
    craftRailNext.addEventListener('click', function () {
      craftRail.scrollBy({ left: railStep(), behavior: 'smooth' });
    });
    craftRail.addEventListener('scroll', updateRailNavState, { passive: true });
    window.addEventListener('resize', updateRailNavState);
    updateRailNavState();
  }

  craftCards.forEach(function (card) {
    var video = card.querySelector('video');
    var playBtn = card.querySelector('.craft-play');
    var idx = parseInt(card.getAttribute('data-index'), 10);

    function openThisReel() { openReel(idx); }
    playBtn.addEventListener('click', function (e) { e.stopPropagation(); openThisReel(); });
    card.addEventListener('click', openThisReel);
    video.addEventListener('click', function (e) { e.stopPropagation(); openThisReel(); });
  });

  /* Autoplay-in-view for craft video previews (muted, so browsers allow it) */
  if ('IntersectionObserver' in window) {
    var craftIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var video = entry.target.querySelector('video');
        if (entry.isIntersecting) {
          video.play().catch(function () {});
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.6 });
    craftCards.forEach(function (c) { craftIO.observe(c); });
  }

  /* ---------------- Reel modal (zoomed video WITH sound) ---------------- */
  var reelModal = document.getElementById('reelModal');
  var reelVideo = document.getElementById('reelVideo');
  var reelTag = document.getElementById('reelTag');
  var reelMuteBtn = document.getElementById('reelMute');
  var reelSoundOn = document.getElementById('reelSoundOn');
  var reelSoundOff = document.getElementById('reelSoundOff');
  var reelCurrent = 0;
  var reelUserMuted = false;

  function openReel(index) {
    if (!reelSources.length) return;
    reelCurrent = (index + reelSources.length) % reelSources.length;
    var item = reelSources[reelCurrent];
    reelVideo.pause();
    reelVideo.src = item.src;
    reelVideo.muted = reelUserMuted;
    reelVideo.loop = true;
    reelTag.textContent = item.caption;
    updateMuteIcon();
    reelModal.classList.add('open');
    reelModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var playPromise = reelVideo.play();
    if (playPromise && playPromise.catch) {
      playPromise.catch(function () {
        /* Autoplay with sound blocked — fall back to muted autoplay */
        reelVideo.muted = true;
        reelUserMuted = true;
        updateMuteIcon();
        reelVideo.play().catch(function () {});
      });
    }
  }

  function closeReel() {
    reelModal.classList.remove('open');
    reelModal.setAttribute('aria-hidden', 'true');
    reelVideo.pause();
    reelVideo.removeAttribute('src');
    reelVideo.load();
    document.body.style.overflow = '';
  }

  function showReelAt(index) { openReel(index); }
  function nextReel() { showReelAt(reelCurrent + 1); }
  function prevReel() { showReelAt(reelCurrent - 1); }

  function updateMuteIcon() {
    reelSoundOn.style.display = reelVideo.muted ? 'none' : 'block';
    reelSoundOff.style.display = reelVideo.muted ? 'block' : 'none';
  }

  reelMuteBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    reelVideo.muted = !reelVideo.muted;
    reelUserMuted = reelVideo.muted;
    updateMuteIcon();
  });

  document.getElementById('reelClose').addEventListener('click', closeReel);
  document.getElementById('reelBackdrop').addEventListener('click', closeReel);
  document.getElementById('reelNext').addEventListener('click', function (e) { e.stopPropagation(); nextReel(); });
  document.getElementById('reelPrev').addEventListener('click', function (e) { e.stopPropagation(); prevReel(); });

  document.addEventListener('keydown', function (e) {
    if (!reelModal.classList.contains('open')) return;
    if (e.key === 'Escape') closeReel();
    if (e.key === 'ArrowRight') nextReel();
    if (e.key === 'ArrowLeft') prevReel();
  });

  /* Swipe support for mobile */
  (function () {
    var touchStartX = 0, touchStartY = 0;
    var stage = document.querySelector('.reel-stage');
    stage.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].screenX - touchStartX;
      var dy = e.changedTouches[0].screenY - touchStartY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) nextReel(); else prevReel();
      }
    }, { passive: true });
  })();

  /* ---------------- Testimonials slider ---------------- */
  var testiTrack = document.getElementById('testiTrack');
  var testiDotsWrap = document.getElementById('testiDots');
  if (testiTrack) {
    var slides = testiTrack.children.length;
    var dots = [];
    for (var i = 0; i < slides; i++) {
      var dot = document.createElement('button');
      if (i === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', 'Show testimonial ' + (i + 1));
      (function (idx) {
        dot.addEventListener('click', function () { goToSlide(idx); });
      })(i);
      testiDotsWrap.appendChild(dot);
      dots.push(dot);
    }
    var slideIndex = 0;
    function goToSlide(idx) {
      slideIndex = idx;
      testiTrack.style.transform = 'translateX(-' + (idx * 100) + '%)';
      dots.forEach(function (d, i) { d.classList.toggle('active', i === idx); });
    }
    var autoSlide = setInterval(function () {
      goToSlide((slideIndex + 1) % slides);
    }, 6000);
    testiTrack.addEventListener('mouseenter', function () { clearInterval(autoSlide); });
  }

  /* ---------------- Order form -> WhatsApp ---------------- */
  var orderForm = document.getElementById('orderForm');
  if (orderForm) {
    orderForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('fName').value.trim();
      var phone = document.getElementById('fPhone').value.trim();
      var need = document.getElementById('fNeed').value;
      var msg = document.getElementById('fMsg').value.trim();

      var text = 'Hi Om Sai Furnishings, I would like to enquire:\n' +
        'Name: ' + name + '\n' +
        'Phone: ' + phone + '\n' +
        'Requirement: ' + need +
        (msg ? '\nDetails: ' + msg : '');

      var url = 'https://wa.me/918510009791?text=' + encodeURIComponent(text);
      window.open(url, '_blank');
    });
  }

  /* ---------------- Shayari strip (hero, single animated line) ---------------- */
  (function () {
    var shayariList = [
      "घर वो मंज़िल है जहाँ थकान भी सुकून बन जाए, हर दीवार पे अपनों की मुस्कान बन जाए, सोफे की गोद में जब शाम ढल जाए, हर दिन की भागदौड़ बस एक कहानी बन जाए।",
      "ईंट-गारे से नहीं, अपनों की आहट से बनता है घर, हर कोने में बसी यादों की महक से बनता है घर, पर्दों की सिलवट, कुर्सी की गरमाहट, इन्हीं छोटी-छोटी बातों से सजता है घर।",
      "जो सुकून सोफे की गोद में मिले, वो सुकून कहीं और नहीं मिलता, थका हुआ मुसाफ़िर भी दहलीज़ पे आके रुक जाता, कमरा चाहे छोटा हो या बड़ा, दिल से सजा हो तो, हर शाम वहाँ आके अपना ही घर लगता है।",
      "अपना घर, अपनी शान, हर डिज़ाइन में हो अपनी पहचान, जो सोचा वही उतरे दीवारों पे, यही तो असली अरमान, हाथों की मेहनत, दिल की लगन जब मिल जाए, तब जाके बनता है एक सपनों का मकान।",
      "खूबसूरत घर सपना नहीं, सही हाथों का हुनर है, हर सिलाई में मेहनत, हर डिज़ाइन में दिल का असर है, कुर्सी से लेकर पर्दे तक, हर चीज़ बोले आपकी कहानी, यही तो ओम साईं की सबसे बड़ी शान और पहचान है।",
      "घर बनाना आसान है, घर को महसूस कराना हुनर है, आपकी सोच और हमारा हाथ जब मिल जाए, तो हर घर खास है, थकान चाहे जितनी हो सफर की, चौखट पे सुकून मिल जाता है, यही वो एहसास है जो हर घर को अपना बनाता है।"
    ];

    var line = document.getElementById('shayariLine');
    if (line) {
      var index = 0;
      var holdMs = 5500;   // how long each line stays fully visible
      var fadeMs = 900;    // must match the CSS transition duration

      var showLine = function (i) {
        line.textContent = shayariList[i];
        // Force a reflow so the fade-in transition reliably re-triggers.
        void line.offsetWidth;
        line.classList.add('is-visible');
      };

      var cycle = function () {
        line.classList.remove('is-visible');
        setTimeout(function () {
          index = (index + 1) % shayariList.length;
          showLine(index);
        }, fadeMs);
      };

      showLine(index);
      setInterval(cycle, holdMs + fadeMs);
    }
  })();

  /* ---------------- Language toggle (English / Hindi) ---------------- */
  (function () {
    var STORAGE_KEY = 'osf_lang';
    var langBtn = document.getElementById('langToggle');

    function applyLanguage(lang) {
      // Swap innerHTML for elements carrying a Hindi translation
      var textEls = document.querySelectorAll('[data-hi]');
      for (var i = 0; i < textEls.length; i++) {
        var el = textEls[i];
        if (typeof el.dataset.en === 'undefined') {
          el.dataset.en = el.innerHTML;
        }
        el.innerHTML = (lang === 'hi') ? el.dataset.hi : el.dataset.en;
      }

      // Swap placeholders for form fields
      var placeholderEls = document.querySelectorAll('[data-hi-placeholder]');
      for (var j = 0; j < placeholderEls.length; j++) {
        var pEl = placeholderEls[j];
        if (typeof pEl.dataset.enPlaceholder === 'undefined') {
          pEl.dataset.enPlaceholder = pEl.getAttribute('placeholder') || '';
        }
        pEl.setAttribute('placeholder', (lang === 'hi') ? pEl.dataset.hiPlaceholder : pEl.dataset.enPlaceholder);
      }

      document.documentElement.setAttribute('lang', lang);
      if (langBtn) {
        langBtn.textContent = (lang === 'hi') ? 'EN' : 'हिं';
        langBtn.setAttribute('aria-label', (lang === 'hi') ? 'Switch to English' : 'हिंदी में बदलें');
      }
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore storage errors */ }
    }

    var currentLang = 'en';
    try { currentLang = localStorage.getItem(STORAGE_KEY) || 'en'; } catch (e) { /* ignore */ }
    applyLanguage(currentLang);

    if (langBtn) {
      langBtn.addEventListener('click', function () {
        currentLang = (currentLang === 'hi') ? 'en' : 'hi';
        applyLanguage(currentLang);
      });
    }
  })();

});
