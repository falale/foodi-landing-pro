/**
 * Foodi — Moteur JavaScript & Animations GSAP
 * Architecture : Preset A "Tech Organique"
 * - Mélangeur Diagnostique (Rotation 3s avec rebond élastique)
 * - Machine à Écrire Télémétrie (Typewriter live avec Mobile Money)
 * - Planificateur Protocole Curseur (Curseur SVG interactif L M M J V S D)
 * - Protocole Archive Empilée (GSAP ScrollTrigger)
 * - Morphing Navbar & Switcher Tarifs FCFA
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarMorph();
  initDiagnosticMixer();
  initTelemetryTypewriter();
  initPlannerCursor();
  initPricingToggle();
  initFaqAccordion();
  initDemoVideoPlayer();
  initServiceVideosShowcase();
  initDoubleFlowSimulators();
  initGsapAnimations();
});

/* ==========================================================================
   1. NAVBAR MORPHING AU SCROLL
   ========================================================================== */
function initNavbarMorph() {
  const nav = document.getElementById('floatingNav');
  if (!nav) return;

  const handleScroll = () => {
    if (window.scrollY > 120) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* ==========================================================================
   2. CARTE 1 : MÉLANGEUR DIAGNOSTIQUE (Rotation 3s rebond élastique)
   ========================================================================== */
function initDiagnosticMixer() {
  const mixer = document.getElementById('diagnosticMixer');
  if (!mixer) return;

  const cards = Array.from(mixer.querySelectorAll('.mixer-card'));
  let order = [0, 1, 2];

  function updateCardPositions() {
    cards.forEach((card, originalIdx) => {
      const currentPos = order.indexOf(originalIdx);
      card.setAttribute('data-pos', currentPos);
    });
  }

  // Initialisation
  updateCardPositions();

  // Cycle toutes les 3 secondes : array.unshift(array.pop())
  setInterval(() => {
    const lastItem = order.pop();
    order.unshift(lastItem);
    updateCardPositions();
  }, 3000);
}

/* ==========================================================================
   3. CARTE 2 : MACHINE À ÉCRIRE TÉLÉMÉTRIE (Flux direct live)
   ========================================================================== */
function initTelemetryTypewriter() {
  const textElement = document.getElementById('telemetryText');
  if (!textElement) return;

  const telemetryLogs = [
    "[12:41:09] 🌊 Wave QR généré : 4 500 F reçu de Moussa D. (0% commission)",
    "[12:41:16] 📱 Orange Money API : 7 000 F validé instantanément",
    "[12:41:24] ⚡ Rapprochement : Solde restaurant crédité (Économie : +1 400 F)",
    "[12:41:31] 🛵 Assignation livreur : Coursier #18 en route vers Cocody",
    "[12:41:40] 🍗 Commande #952 transmise en cuisine : Prêt dans 14 min"
  ];

  let currentLogIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 35;

  function typeStep() {
    const fullText = telemetryLogs[currentLogIdx];

    if (!isDeleting) {
      textElement.textContent = fullText.substring(0, charIdx + 1);
      charIdx++;

      if (charIdx >= fullText.length) {
        // Pause avant effacement ou message suivant
        setTimeout(() => {
          isDeleting = true;
          typeStep();
        }, 2200);
        return;
      }
    } else {
      textElement.textContent = fullText.substring(0, charIdx - 1);
      charIdx--;

      if (charIdx <= 0) {
        isDeleting = false;
        currentLogIdx = (currentLogIdx + 1) % telemetryLogs.length;
      }
    }

    const currentSpeed = isDeleting ? 18 : typingSpeed;
    setTimeout(typeStep, currentSpeed);
  }

  typeStep();
}

/* ==========================================================================
   4. CARTE 3 : PLANIFICATEUR PROTOCOLE CURSEUR (Curseur SVG autonome)
   ========================================================================== */
function initPlannerCursor() {
  const container = document.getElementById('plannerGridContainer');
  const cursor = document.getElementById('simulatedCursor');
  const days = Array.from(document.querySelectorAll('.planner-day'));
  const saveBtn = document.getElementById('plannerSaveBtn');
  const statusEl = document.getElementById('plannerStatus');

  if (!container || !cursor || days.length === 0 || !saveBtn) return;

  // Ordre des jours à activer pour la démonstration (Vendredi, Samedi, Dimanche)
  const targetDaysIdx = [4, 5, 6]; 
  let currentTargetStep = 0;

  function runCursorCycle() {
    const dayIndex = targetDaysIdx[currentTargetStep];
    const targetDay = days[dayIndex];

    const containerRect = container.getBoundingClientRect();
    const dayRect = targetDay.getBoundingClientRect();

    // 1. Déplacer vers la cellule de jour
    const targetLeft = dayRect.left - containerRect.left + (dayRect.width / 2) - 10;
    const targetTop = dayRect.top - containerRect.top + (dayRect.height / 2) - 8;

    cursor.style.left = `${targetLeft}px`;
    cursor.style.top = `${targetTop}px`;

    // 2. Clic (scale 0.85) après arrivée
    setTimeout(() => {
      cursor.classList.add('cursor-click');
      targetDay.classList.add('day-active');

      setTimeout(() => {
        cursor.classList.remove('cursor-click');

        // 3. Déplacer vers le bouton Sauvegarder
        setTimeout(() => {
          const btnRect = saveBtn.getBoundingClientRect();
          const btnLeft = btnRect.left - containerRect.left + (btnRect.width / 2) - 10;
          const btnTop = btnRect.top - containerRect.top + (btnRect.height / 2) - 8;

          cursor.style.left = `${btnLeft}px`;
          cursor.style.top = `${btnTop}px`;

          // 4. Clic sur le bouton Sauvegarder
          setTimeout(() => {
            cursor.classList.add('cursor-click');
            saveBtn.style.transform = 'scale(0.95)';
            saveBtn.textContent = '✓ Synchronisé';
            saveBtn.style.backgroundColor = '#CC5833';
            if (statusEl) statusEl.textContent = 'Relais 2G Prêt';

            setTimeout(() => {
              cursor.classList.remove('cursor-click');
              saveBtn.style.transform = 'scale(1)';

              // 5. Attente avant prochain cycle
              setTimeout(() => {
                saveBtn.textContent = 'Sauvegarder';
                saveBtn.style.backgroundColor = '#2E4036';
                currentTargetStep = (currentTargetStep + 1) % targetDaysIdx.length;

                // Si on a bouclé, réinitialiser les jours
                if (currentTargetStep === 0) {
                  days.forEach(d => d.classList.remove('day-active'));
                }

                runCursorCycle();
              }, 2500);

            }, 250);
          }, 600);

        }, 500);

      }, 200);

    }, 600);
  }

  // Lancement après chargement initial
  setTimeout(runCursorCycle, 1500);
}

/* ==========================================================================
   5. SWITCHER TARIFS MENSUEL / ANNUEL (-20%)
   ========================================================================== */
function initPricingToggle() {
  const btnMonthly = document.getElementById('toggleMonthly');
  const btnYearly = document.getElementById('toggleYearly');
  const priceElements = document.querySelectorAll('.pricing-val');
  const oldPriceElements = document.querySelectorAll('.old-pricing-val');
  const periodLabels = document.querySelectorAll('.pricing-period-label');

  if (!btnMonthly || !btnYearly) return;

  function setPeriod(period) {
    if (period === 'monthly') {
      btnMonthly.classList.add('bg-mousse', 'text-creme-pure', 'shadow-md');
      btnMonthly.classList.remove('text-charbon/70');
      btnYearly.classList.remove('bg-mousse', 'text-creme-pure', 'shadow-md');
      btnYearly.classList.add('text-charbon/70');

      priceElements.forEach(el => {
        el.textContent = el.getAttribute('data-monthly');
      });
      oldPriceElements.forEach(el => {
        el.textContent = el.getAttribute('data-monthly');
      });
      periodLabels.forEach(label => {
        label.textContent = 'Facturé mensuellement';
      });
    } else {
      btnYearly.classList.add('bg-mousse', 'text-creme-pure', 'shadow-md');
      btnYearly.classList.remove('text-charbon/70');
      btnMonthly.classList.remove('bg-mousse', 'text-creme-pure', 'shadow-md');
      btnMonthly.classList.add('text-charbon/70');

      priceElements.forEach(el => {
        el.textContent = el.getAttribute('data-yearly');
      });
      oldPriceElements.forEach(el => {
        el.textContent = el.getAttribute('data-yearly');
      });
      periodLabels.forEach(label => {
        label.textContent = 'Facturé annuellement (-20%)';
      });
    }
  }

  btnMonthly.addEventListener('click', () => setPeriod('monthly'));
  btnYearly.addEventListener('click', () => setPeriod('yearly'));
}

/* ==========================================================================
   6. ACCORDÉON FAQ INTERACTIF
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (faqItems.length === 0) return;

  faqItems.forEach(item => {
    const toggleBtn = item.querySelector('.faq-toggle');
    const content = item.querySelector('.faq-content');

    if (!toggleBtn || !content) return;

    toggleBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('faq-open');

      // Fermer tous les autres éléments
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('faq-open');
          const otherBtn = otherItem.querySelector('.faq-toggle');
          const otherContent = otherItem.querySelector('.faq-content');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherContent) otherContent.style.maxHeight = null;
        }
      });

      // Basculer l'état actuel
      if (isOpen) {
        item.classList.remove('faq-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        content.style.maxHeight = null;
      } else {
        item.classList.add('faq-open');
        toggleBtn.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
}

/* ==========================================================================
   7. ANIMATIONS GSAP & SCROLLTRIGGER
   ========================================================================== */
function splitElementIntoWords(element) {
  if (!element || element.dataset.wordsSplit === 'true') return [];
  element.dataset.wordsSplit = 'true';

  const wordInners = [];

  function walk(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent;
      if (!text || !text.trim()) return;

      const fragment = document.createDocumentFragment();
      const parts = text.split(/(\s+)/);

      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(part));
        } else {
          const wrap = document.createElement('span');
          wrap.className = 'word-reveal-wrap';

          const inner = document.createElement('span');
          inner.className = 'word-reveal-inner';
          inner.textContent = part;

          wrap.appendChild(inner);
          fragment.appendChild(wrap);
          wordInners.push(inner);
        }
      });

      node.parentNode.replaceChild(fragment, node);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(walk);
    }
  }

  walk(element);
  return wordInners;
}

function initGsapAnimations() {
  if (typeof gsap === 'undefined') return;

  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Préparer la découpe mot par mot du Hero et des titres de chaque section
  const heroTitleWords = splitElementIntoWords(document.querySelector('#hero h1'));
  const heroSubWords = splitElementIntoWords(document.querySelector('#hero .hero-subtext'));

  const sectionHeadings = Array.from(document.querySelectorAll('section h2, section .section-word-anim'));
  const sectionWordGroups = sectionHeadings.map((heading) => ({
    triggerEl: heading,
    words: splitElementIntoWords(heading)
  })).filter((group) => group.words.length > 0);

  // Contexte d'animation protégé
  const ctx = gsap.context(() => {

    // A. Hero : Badge & CTA en fade-up + Animation mot par mot sur le titre et le sous-titre
    gsap.from('.hero-stagger-group > *:not(.hero-word-target)', {
      y: 30,
      opacity: 0,
      duration: 0.9,
      stagger: 0.15,
      ease: 'power3.out',
      delay: 0.15
    });

    if (heroTitleWords.length > 0) {
      gsap.from(heroTitleWords, {
        yPercent: 115,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        delay: 0.2
      });
    }

    if (heroSubWords.length > 0) {
      gsap.from(heroSubWords, {
        yPercent: 100,
        opacity: 0,
        duration: 0.65,
        stagger: 0.025,
        ease: 'power3.out',
        delay: 0.55
      });
    }

    // Animation mot par mot au scroll sur chaque titre de section
    sectionWordGroups.forEach(({ triggerEl, words }) => {
      gsap.from(words, {
        yPercent: 110,
        opacity: 0,
        duration: 0.7,
        stagger: 0.045,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top 88%',
          once: true
        }
      });
    });

    // Parallaxe Hero Image
    gsap.to('.hero-bg-img', {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // B. Révélation Manifeste (ScrollTrigger)
    gsap.from('.manifesto-part-1', {
      y: 35,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#philosophie',
        start: 'top 75%'
      }
    });

    gsap.from('.manifesto-part-2', {
      y: 45,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.2,
      scrollTrigger: {
        trigger: '#philosophie',
        start: 'top 70%'
      }
    });

    // Parallaxe image texture du manifeste
    gsap.to('.manifesto-bg-img', {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: '#philosophie',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });

    // C. Protocole Archive Empilée Sticky (Pin & Scale)
    const protocolCards = gsap.utils.toArray('.protocol-card');
    if (protocolCards.length > 1) {
      protocolCards.forEach((card, index) => {
        if (index < protocolCards.length - 1) {
          ScrollTrigger.create({
            trigger: protocolCards[index + 1],
            start: 'top 35%',
            end: 'top 10%',
            scrub: true,
            onUpdate: (self) => {
              const progress = self.progress;
              // Transition vers scale(0.9), blur(12px) et fade à 0.6
              const scale = 1 - (progress * 0.08);
              const blur = progress * 12;
              const opacity = 1 - (progress * 0.45);

              card.style.transform = `scale(${scale})`;
              card.style.filter = `blur(${blur}px)`;
              card.style.opacity = `${opacity}`;
            }
          });
        }
      });
    }

  });

  // Nettoyage éventuel
  window.addEventListener('beforeunload', () => {
    ctx.revert();
  });
}

/* ==========================================================================
   8. LECTEUR VIDÉO ANIMÉ 12s & BASCULE CAPTURE RÉELLE (SECTION #demo)
   ========================================================================== */
function initDemoVideoPlayer() {
  const modeVideoBtn = document.getElementById('demoModeVideo');
  const modeCaptureBtn = document.getElementById('demoModeCapture');
  const videoContainer = document.getElementById('demoVideoContainer');
  const captureContainer = document.getElementById('demoCaptureContainer');

  const scenes = Array.from(document.querySelectorAll('.demo-video-scene'));
  const stepCards = Array.from(document.querySelectorAll('.demo-step-card'));
  const segments = Array.from(document.querySelectorAll('.demo-segment-btn'));
  const progressBar = document.getElementById('demoProgressBar');
  const timecodeEl = document.getElementById('demoTimecode');
  const playPauseBtn = document.getElementById('demoPlayPauseBtn');
  const playIcon = document.getElementById('demoPlayIcon');
  const pauseIcon = document.getElementById('demoPauseIcon');
  const replayBtn = document.getElementById('demoReplayBtn');

  if (!videoContainer || scenes.length === 0) return;

  const SCENE_DURATION = 3000;
  const TOTAL_DURATION = SCENE_DURATION * scenes.length; // 12 000 ms (12 secondes)

  let elapsedMs = 0;
  let isPlaying = true;
  let lastTimestamp = null;
  let activeSceneIdx = -1;

  function formatSeconds(ms) {
    const sec = Math.min(12, Math.floor(ms / 1000));
    return `00:${sec.toString().padStart(2, '0')} / 00:12`;
  }

  function updatePlayButtonUI() {
    if (!playIcon || !pauseIcon) return;
    if (isPlaying) {
      playIcon.classList.add('hidden');
      pauseIcon.classList.remove('hidden');
    } else {
      playIcon.classList.remove('hidden');
      pauseIcon.classList.add('hidden');
    }
  }

  function setScene(index) {
    if (index === activeSceneIdx) return;
    activeSceneIdx = index;

    scenes.forEach((scene, i) => {
      scene.classList.toggle('is-active', i === index);
    });

    stepCards.forEach((card, i) => {
      card.classList.toggle('is-step-active', i === index);
    });

    segments.forEach((seg, i) => {
      if (i === index) {
        seg.classList.add('text-creme-pure', 'bg-argile');
        seg.classList.remove('text-creme-darker/60', 'bg-white/10');
      } else {
        seg.classList.remove('text-creme-pure', 'bg-argile');
        seg.classList.add('text-creme-darker/60', 'bg-white/10');
      }
    });
  }

  function renderTimeline() {
    const pct = Math.min(100, (elapsedMs / TOTAL_DURATION) * 100);
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (timecodeEl) timecodeEl.textContent = formatSeconds(elapsedMs);

    const targetScene = Math.min(scenes.length - 1, Math.floor(elapsedMs / SCENE_DURATION));
    setScene(targetScene);
  }

  function tick(timestamp) {
    if (lastTimestamp !== null && isPlaying && !videoContainer.classList.contains('hidden')) {
      elapsedMs = (elapsedMs + (timestamp - lastTimestamp)) % TOTAL_DURATION;
      renderTimeline();
    }
    lastTimestamp = timestamp;
    requestAnimationFrame(tick);
  }

  function jumpToScene(index) {
    elapsedMs = index * SCENE_DURATION;
    renderTimeline();
    if (!videoContainer.classList.contains('hidden') && !isPlaying) {
      isPlaying = true;
      updatePlayButtonUI();
    }
  }

  // Bascule Vidéo Animée (12s) <-> Capture Réelle
  if (modeVideoBtn && modeCaptureBtn && captureContainer) {
    modeVideoBtn.addEventListener('click', () => {
      videoContainer.classList.remove('hidden');
      captureContainer.classList.add('hidden');
      modeVideoBtn.classList.add('bg-mousse', 'text-creme-pure', 'shadow-md');
      modeVideoBtn.classList.remove('text-charbon/70');
      modeCaptureBtn.classList.remove('bg-mousse', 'text-creme-pure', 'shadow-md');
      modeCaptureBtn.classList.add('text-charbon/70');
    });

    modeCaptureBtn.addEventListener('click', () => {
      captureContainer.classList.remove('hidden');
      videoContainer.classList.add('hidden');
      modeCaptureBtn.classList.add('bg-mousse', 'text-creme-pure', 'shadow-md');
      modeCaptureBtn.classList.remove('text-charbon/70');
      modeVideoBtn.classList.remove('bg-mousse', 'text-creme-pure', 'shadow-md');
      modeVideoBtn.classList.add('text-charbon/70');
    });
  }

  if (playPauseBtn) {
    playPauseBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      updatePlayButtonUI();
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      elapsedMs = 0;
      isPlaying = true;
      updatePlayButtonUI();
      renderTimeline();
    });
  }

  segments.forEach((btn, idx) => {
    btn.addEventListener('click', () => jumpToScene(idx));
  });

  stepCards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      if (modeVideoBtn) modeVideoBtn.click();
      jumpToScene(idx);
    });
  });

  updatePlayButtonUI();
  renderTimeline();
  requestAnimationFrame(tick);
}

/* ==========================================================================
   9. SIMULATEURS DOUBLE FLUX : SCAN TABLE (SALLE/CUISINE/CAISSE) & LOCALITÉ
   ========================================================================== */
function initDoubleFlowSimulators() {
  // A. Simulateur Client Physique : Scan QR Menu -> Cuisine + Caisse + Client
  const simBtn = document.getElementById('simulateTableBtn');
  const screensWrap = document.getElementById('tableSyncScreens');
  const kitchenOrderEl = document.getElementById('simKitchenOrder');
  const kitchenDishEl = document.getElementById('simKitchenDish');
  const posStatusEl = document.getElementById('simPosStatus');
  const posTotalEl = document.getElementById('simPosTotal');
  const clientMsgEl = document.getElementById('simClientMsg');
  const clientPriceEl = document.getElementById('simClientPrice');

  if (simBtn && kitchenOrderEl && posTotalEl && clientPriceEl) {
    const tableScenarios = [
      { order: '#TAB-04 • En file', dish: '2× Poulet Yassa', total: '7 000 FCFA', price: '7 000 F (Wave/Cash)' },
      { order: '#TAB-07 • Reçu KDS', dish: '1× Thiéboudienne + Bissap', total: '4 000 FCFA', price: '4 000 F (Wave 0%)' },
      { order: '#TAB-12 • En prépa', dish: '3× Alloco Poulet Braisé', total: '9 000 FCFA', price: '9 000 F (OM/Cash)' },
      { order: '#TAB-02 • Prioritaire', dish: '2× Brochettes & Plantain', total: '6 500 FCFA', price: '6 500 F (Facturé ✓)' }
    ];
    let scenarioIdx = 0;

    simBtn.addEventListener('click', () => {
      scenarioIdx = (scenarioIdx + 1) % tableScenarios.length;
      const item = tableScenarios[scenarioIdx];

      kitchenOrderEl.textContent = item.order;
      kitchenDishEl.textContent = item.dish;
      posStatusEl.textContent = 'Facture émise ✓';
      posTotalEl.textContent = `Total : ${item.total}`;
      clientMsgEl.textContent = 'Facture reçue ✓';
      clientPriceEl.textContent = item.price;

      if (screensWrap) {
        screensWrap.classList.add('scale-[0.98]', 'opacity-80');
        setTimeout(() => {
          screensWrap.classList.remove('scale-[0.98]', 'opacity-80');
        }, 160);
      }
    });
  }

  // B. Simulateur Client Virtuel : Routage par Localité (Restaurant + Livreur local)
  const localityBtns = Array.from(document.querySelectorAll('.locality-btn'));
  const restoNameEl = document.getElementById('zoneRestoName');
  const restoDistEl = document.getElementById('zoneRestoDist');
  const riderNameEl = document.getElementById('zoneRiderName');
  const riderEtaEl = document.getElementById('zoneRiderEta');

  if (localityBtns.length > 0 && restoNameEl && riderNameEl) {
    const zoneDirectory = {
      plateau: {
        resto: 'Le Palais du Thiéboudienne',
        dist: 'Secteur Plateau • à 450 m',
        rider: 'Salif Diop • Brigade Plateau',
        eta: 'Livraison estimée : 11 min'
      },
      almadies: {
        resto: 'Terrasse Grill des Almadies',
        dist: 'Secteur Almadies • à 620 m',
        rider: 'Moussa Ndiaye • Zone Almadies',
        eta: 'Livraison estimée : 12 min'
      },
      mermoz: {
        resto: 'Chez Tantie Awa • Mermoz',
        dist: 'Secteur Mermoz • à 380 m',
        rider: 'Ibrahima Fall • Brigade Mermoz',
        eta: 'Livraison estimée : 9 min'
      },
      parcelles: {
        resto: 'Fast-Food Teranga • Parcelles',
        dist: 'Secteur Parcelles • à 510 m',
        rider: 'Cheikh Gueye • Zone Parcelles',
        eta: 'Livraison estimée : 13 min'
      }
    };

    localityBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const zoneKey = btn.getAttribute('data-zone');
        const info = zoneDirectory[zoneKey];
        if (!info) return;

        localityBtns.forEach((b) => {
          b.classList.remove('bg-argile', 'text-creme-pure', 'shadow-md');
          b.classList.add('bg-white/10', 'text-creme-darker');
        });
        btn.classList.add('bg-argile', 'text-creme-pure', 'shadow-md');
        btn.classList.remove('bg-white/10', 'text-creme-darker');

        restoNameEl.textContent = info.resto;
        restoDistEl.textContent = info.dist;
        riderNameEl.textContent = info.rider;
        riderEtaEl.textContent = info.eta;
      });
    });
  }
}

/* ==========================================================================
   10. LECTEUR VIDÉOS CINÉMA DU DÉROULEMENT DU SERVICE (#videos-service)
   ========================================================================== */
function initServiceVideosShowcase() {
  const stage = document.getElementById('serviceVideoStage');
  const videoGroups = Array.from(document.querySelectorAll('.service-video-group'));
  const playlistCards = Array.from(document.querySelectorAll('.service-playlist-card'));
  const chapterBtns = Array.from(document.querySelectorAll('.service-chapter-btn'));
  const badgeEl = document.getElementById('serviceVideoBadge');
  const timecodeEl = document.getElementById('serviceVideoTimecode');
  const captionEl = document.getElementById('serviceVideoCaption');
  const chapterBadgeEl = document.getElementById('serviceVideoChapterBadge');
  const timelineEl = document.getElementById('serviceVideoTimeline');
  const progressBarEl = document.getElementById('serviceVideoProgress');
  const playPauseBtn = document.getElementById('serviceVideoPlayPause');
  const playGlyph = document.getElementById('servicePlayGlyph');
  const pauseGlyph = document.getElementById('servicePauseGlyph');
  const playPauseLabel = document.getElementById('servicePlayPauseLabel');
  const replayBtn = document.getElementById('serviceVideoReplay');
  const nextBtn = document.getElementById('serviceVideoNext');

  if (!stage || videoGroups.length === 0) return;

  const SCENE_MS = 4000;
  const SCENES_PER_VIDEO = 3;
  const VIDEO_DURATION = SCENE_MS * SCENES_PER_VIDEO; // 12 000 ms par vidéo

  const videosMeta = [
    {
      badge: 'VIDÉO 01 • SERVICE SUR PLACE',
      captions: [
        'Le client scanne le QR Menu sur sa table et valide ses plats en moins de 15 secondes.',
        'La cuisine (KDS) et la caisse reçoivent simultanément le ticket #TAB-04 en temps réel.',
        'La caisse édite la facture et le client règle en 1 clic via Wave ou Orange Money à 0%.'
      ]
    },
    {
      badge: 'VIDÉO 02 • CUISINE & RELAIS 2G',
      captions: [
        'Pendant le coup de feu, chaque commande est classée automatiquement sur l’écran KDS.',
        'En cas de coupure fibre ou 4G, le relais crypté 2G/SMS assure la continuité sans perte.',
        'Dès que le plat est dressé, le client reçoit sa notification de retrait sur WhatsApp.'
      ]
    },
    {
      badge: 'VIDÉO 03 • LIVRAISON PAR ZONE',
      captions: [
        'Le client à distance choisit sa localité : Foodi identifie instantanément sa zone.',
        'La commande part au restaurant partenaire et au livreur affecté à ce quartier.',
        'Livraison chaude en 14 min avec itinéraire GPS précis et 100% de marge conservée.'
      ]
    }
  ];

  let currentVideoIdx = 0;
  let currentSceneIdx = -1;
  let elapsedMs = 0;
  let isPlaying = true;
  let lastFrameTime = null;

  function formatSec(ms) {
    const sec = Math.min(12, Math.floor(ms / 1000));
    return `00:${sec.toString().padStart(2, '0')} / 00:12`;
  }

  function syncPlayButton() {
    if (!playGlyph || !pauseGlyph || !playPauseLabel) return;
    if (isPlaying) {
      playGlyph.classList.add('hidden');
      pauseGlyph.classList.remove('hidden');
      playPauseLabel.textContent = 'Pause';
    } else {
      playGlyph.classList.remove('hidden');
      pauseGlyph.classList.add('hidden');
      playPauseLabel.textContent = 'Lire';
    }
  }

  function applyScene(videoIdx, sceneIdx) {
    const activeGroup = videoGroups[videoIdx];
    if (!activeGroup) return;

    const scenes = Array.from(activeGroup.querySelectorAll('.service-video-scene'));
    scenes.forEach((scene, idx) => {
      scene.classList.toggle('is-active', idx === sceneIdx);
    });

    chapterBtns.forEach((btn, idx) => {
      if (idx === sceneIdx) {
        btn.classList.add('bg-argile', 'text-creme-pure');
        btn.classList.remove('bg-white/10', 'text-creme-darker/75');
      } else {
        btn.classList.remove('bg-argile', 'text-creme-pure');
        btn.classList.add('bg-white/10', 'text-creme-darker/75');
      }
    });

    const meta = videosMeta[videoIdx];
    if (meta && captionEl) {
      captionEl.textContent = meta.captions[sceneIdx] || '';
    }
    if (chapterBadgeEl) {
      chapterBadgeEl.textContent = `Scène ${sceneIdx + 1}/3`;
    }
  }

  function selectVideo(videoIdx, resetTime = true) {
    currentVideoIdx = (videoIdx + videoGroups.length) % videoGroups.length;
    if (resetTime) {
      elapsedMs = 0;
    }
    currentSceneIdx = -1;

    videoGroups.forEach((group, idx) => {
      if (idx === currentVideoIdx) {
        group.classList.remove('hidden');
        group.classList.add('is-active');
      } else {
        group.classList.add('hidden');
        group.classList.remove('is-active');
      }
    });

    playlistCards.forEach((card, idx) => {
      const statusPill = card.querySelector('.playlist-status-pill');
      const isSelected = idx === currentVideoIdx;
      card.classList.toggle('is-video-active', isSelected);
      if (statusPill) {
        statusPill.classList.toggle('hidden', !isSelected);
      }
    });

    const meta = videosMeta[currentVideoIdx];
    if (meta && badgeEl) {
      badgeEl.textContent = meta.badge;
    }

    renderFrame();
  }

  function renderFrame() {
    const pct = Math.min(100, (elapsedMs / VIDEO_DURATION) * 100);
    if (progressBarEl) progressBarEl.style.width = `${pct}%`;
    if (timecodeEl) timecodeEl.textContent = formatSec(elapsedMs);

    const targetScene = Math.min(SCENES_PER_VIDEO - 1, Math.floor(elapsedMs / SCENE_MS));
    if (targetScene !== currentSceneIdx) {
      currentSceneIdx = targetScene;
      applyScene(currentVideoIdx, currentSceneIdx);
    }
  }

  function tick(timestamp) {
    if (lastFrameTime !== null && isPlaying) {
      elapsedMs += (timestamp - lastFrameTime);
      if (elapsedMs >= VIDEO_DURATION) {
        selectVideo(currentVideoIdx + 1, true);
      } else {
        renderFrame();
      }
    }
    lastFrameTime = timestamp;
    requestAnimationFrame(tick);
  }

  if (playPauseBtn) {
    playPauseBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      syncPlayButton();
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      elapsedMs = 0;
      currentSceneIdx = -1;
      isPlaying = true;
      syncPlayButton();
      renderFrame();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      isPlaying = true;
      syncPlayButton();
      selectVideo(currentVideoIdx + 1, true);
    });
  }

  if (timelineEl) {
    timelineEl.addEventListener('click', (e) => {
      const rect = timelineEl.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      elapsedMs = ratio * (VIDEO_DURATION - 50);
      renderFrame();
    });
  }

  chapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chapterIdx = parseInt(btn.getAttribute('data-chapter'), 10);
      if (Number.isNaN(chapterIdx)) return;
      elapsedMs = chapterIdx * SCENE_MS;
      isPlaying = true;
      syncPlayButton();
      renderFrame();
    });
  });

  playlistCards.forEach((card) => {
    card.addEventListener('click', () => {
      const vidIdx = parseInt(card.getAttribute('data-video-select'), 10);
      if (Number.isNaN(vidIdx)) return;
      isPlaying = true;
      syncPlayButton();
      selectVideo(vidIdx, true);
    });
  });

  syncPlayButton();
  selectVideo(0, true);
  requestAnimationFrame(tick);
}
