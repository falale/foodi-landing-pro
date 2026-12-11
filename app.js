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
  initMenuOrderTicketTester();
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

  const demoWhatsappBtn = document.getElementById('demoWhatsappBtn');
  const demoWhatsappFeedback = document.getElementById('demoWhatsappFeedback');
  const demoWhatsappFallbackLink = document.getElementById('demoWhatsappFallbackLink');
  const demoSceneMessages = [
    'Bonjour Foodi, je teste la démo en direct (Étape 01 : Menu WhatsApp & Commande en 1 clic).',
    'Bonjour Foodi, je teste la démo en direct (Étape 02 : Récapitulatif transparent avec livraison).',
    'Bonjour Foodi, je teste la démo en direct (Étape 03 : Encaissement Wave / Orange Money 0%).',
    'Bonjour Foodi, je teste la démo en direct (Étape 04 : Relais SMS & Assignation livreur).'
  ];

  function updateDemoWhatsappHref(sceneIdx) {
    if (!demoWhatsappBtn) return;
    const idx = Math.max(0, Math.min(demoSceneMessages.length - 1, sceneIdx));
    const encodedMsg = encodeURIComponent(demoSceneMessages[idx]);
    demoWhatsappBtn.href = `https://wa.me/221776347443?text=${encodedMsg}`;
    if (demoWhatsappFallbackLink) {
      demoWhatsappFallbackLink.href = `https://api.whatsapp.com/send?phone=221776347443&text=${encodedMsg}`;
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

    updateDemoWhatsappHref(index);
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

  // Rétroaction visuelle immédiate au clic sur le bouton WhatsApp de la démo
  if (demoWhatsappBtn) {
    demoWhatsappBtn.addEventListener('click', () => {
      updateDemoWhatsappHref(activeSceneIdx);
      if (demoWhatsappFeedback) {
        demoWhatsappFeedback.classList.remove('hidden');
      }
    });
  }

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
  const playerCard = document.getElementById('serviceVideoPlayerCard');
  const stage = document.getElementById('serviceVideoStage');
  const pauseOverlay = document.getElementById('serviceVideoPauseOverlay');
  const videoGroups = Array.from(document.querySelectorAll('.service-video-group'));
  const playlistCards = Array.from(document.querySelectorAll('.service-playlist-card'));
  const chapterBtns = Array.from(document.querySelectorAll('.service-chapter-btn'));
  const badgeEl = document.getElementById('serviceVideoBadge');
  const stateBadgeEl = document.getElementById('serviceVideoStateBadge');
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
      stepNames: ['Scan QR Table', 'Cuisine & Caisse', 'Paiement Wave'],
      captions: [
        'Le client scanne le QR Menu sur sa table et valide ses plats en moins de 15 secondes.',
        'La cuisine (KDS) et la caisse reçoivent simultanément le ticket #TAB-04 en temps réel.',
        'La caisse édite la facture et le client règle en 1 clic via Wave ou Orange Money à 0%.'
      ]
    },
    {
      badge: 'VIDÉO 02 • CUISINE & RELAIS 2G',
      stepNames: ['File KDS Midi', 'Relais 2G / SMS', 'Client Notifié'],
      captions: [
        'Pendant le coup de feu, chaque commande est classée automatiquement sur l’écran KDS.',
        'En cas de coupure fibre ou 4G, le relais crypté 2G/SMS imprime le ticket sans perte.',
        'Dès que le plat est dressé, le client reçoit sa notification de retrait sur WhatsApp.'
      ]
    },
    {
      badge: 'VIDÉO 03 • LIVRAISON PAR ZONE',
      stepNames: ['Choix Localité', 'Trajet Livreur', 'Livré Chaud'],
      captions: [
        'Le client à distance choisit sa localité : Foodi verrouille le restaurant de sa zone.',
        'Le livreur de la brigade locale reçoit l’itinéraire GPS et livre en 11 minutes.',
        'Repas remis chaud avec 5/5 de satisfaction et 100% de marge pour le restaurant.'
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
    if (stage) stage.classList.toggle('is-paused', !isPlaying);
    if (pauseOverlay) pauseOverlay.classList.toggle('hidden', isPlaying);
    if (stateBadgeEl) {
      stateBadgeEl.textContent = isPlaying ? 'EN LECTURE' : 'EN PAUSE';
      stateBadgeEl.classList.toggle('bg-emerald-500/20', isPlaying);
      stateBadgeEl.classList.toggle('text-emerald-300', isPlaying);
      stateBadgeEl.classList.toggle('bg-amber-500/20', !isPlaying);
      stateBadgeEl.classList.toggle('text-amber-300', !isPlaying);
    }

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

  function applyScene(videoIdx, sceneIdx, forceRestart = false) {
    const activeGroup = videoGroups[videoIdx];
    if (!activeGroup) return;

    const scenes = Array.from(activeGroup.querySelectorAll('.service-video-scene'));
    scenes.forEach((scene, idx) => {
      if (idx === sceneIdx) {
        if (forceRestart || scene.classList.contains('is-active')) {
          scene.classList.remove('is-active');
          void scene.offsetWidth;
        }
        scene.classList.add('is-active');
      } else {
        scene.classList.remove('is-active');
      }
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

  function selectVideo(videoIdx, resetTime = true, scrollToPlayer = false) {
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
      const progressWrap = card.querySelector('.playlist-progress-wrap');
      const isSelected = idx === currentVideoIdx;
      card.classList.toggle('is-video-active', isSelected);
      if (statusPill) {
        statusPill.classList.toggle('hidden', !isSelected);
      }
      if (progressWrap) {
        progressWrap.classList.toggle('hidden', !isSelected);
      }
    });

    const meta = videosMeta[currentVideoIdx];
    if (meta && badgeEl) {
      badgeEl.textContent = meta.badge;
    }

    renderFrame(true);

    if (scrollToPlayer && playerCard) {
      const rect = playerCard.getBoundingClientRect();
      if (rect.top < 75 || rect.bottom > window.innerHeight) {
        playerCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  function renderFrame(forceRestart = false) {
    const pct = Math.min(100, (elapsedMs / VIDEO_DURATION) * 100);
    if (progressBarEl) progressBarEl.style.width = `${pct}%`;
    if (timecodeEl) timecodeEl.textContent = formatSec(elapsedMs);

    const targetScene = Math.min(SCENES_PER_VIDEO - 1, Math.floor(elapsedMs / SCENE_MS));
    if (targetScene !== currentSceneIdx || forceRestart) {
      currentSceneIdx = targetScene;
      applyScene(currentVideoIdx, currentSceneIdx, forceRestart);
    }

    // Synchroniser la barre de progression et le label dans la carte playlist active
    const activeCard = playlistCards[currentVideoIdx];
    if (activeCard) {
      const cardBar = activeCard.querySelector('.playlist-progress-bar');
      const cardStep = activeCard.querySelector('.playlist-step-text');
      if (cardBar) cardBar.style.width = `${pct}%`;
      if (cardStep) {
        const meta = videosMeta[currentVideoIdx];
        const stepName = meta && meta.stepNames ? meta.stepNames[currentSceneIdx] : '';
        cardStep.textContent = `${currentSceneIdx + 1}/3 • ${stepName}`;
      }
    }
  }

  function tick(timestamp) {
    if (lastFrameTime !== null && isPlaying) {
      const delta = Math.min(100, Math.max(0, timestamp - lastFrameTime));
      elapsedMs += delta;
      if (elapsedMs >= VIDEO_DURATION) {
        selectVideo(currentVideoIdx + 1, true, false);
      } else {
        renderFrame(false);
      }
    }
    lastFrameTime = timestamp;
    requestAnimationFrame(tick);
  }

  function togglePlayPause() {
    isPlaying = !isPlaying;
    syncPlayButton();
  }

  if (stage) {
    stage.addEventListener('click', togglePlayPause);
  }

  if (playPauseBtn) {
    playPauseBtn.addEventListener('click', togglePlayPause);
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      elapsedMs = 0;
      currentSceneIdx = -1;
      isPlaying = true;
      syncPlayButton();
      renderFrame(true);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      isPlaying = true;
      syncPlayButton();
      selectVideo(currentVideoIdx + 1, true, false);
    });
  }

  if (timelineEl) {
    timelineEl.addEventListener('click', (e) => {
      const rect = timelineEl.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      elapsedMs = ratio * (VIDEO_DURATION - 50);
      renderFrame(true);
    });
  }

  chapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chapterIdx = parseInt(btn.getAttribute('data-chapter'), 10);
      if (Number.isNaN(chapterIdx)) return;
      elapsedMs = chapterIdx * SCENE_MS;
      isPlaying = true;
      syncPlayButton();
      renderFrame(true);
    });
  });

  playlistCards.forEach((card) => {
    card.addEventListener('click', () => {
      const vidIdx = parseInt(card.getAttribute('data-video-select'), 10);
      if (Number.isNaN(vidIdx)) return;
      isPlaying = true;
      syncPlayButton();
      selectVideo(vidIdx, true, true);
    });
  });

  syncPlayButton();
  selectVideo(0, true, false);
  requestAnimationFrame(tick);
}

/* ==========================================================================
   11. TESTEUR INTERACTIF DIRECT : MENU -> COMMANDE -> TICKET (#test-parcours)
   ========================================================================== */
function initMenuOrderTicketTester() {
  const menuList = document.getElementById('testMenuList');
  const menuBadgeBtn = document.getElementById('testMenuBadgeBtn');
  const activeRestoBadgeEl = document.getElementById('testActiveRestoBadge');
  const restaurantSelectEl = document.getElementById('testRestaurantSelect');
  const categoryTabs = Array.from(document.querySelectorAll('.test-cat-tab'));

  const inspectorEl = document.getElementById('testDishInspector');
  const inspectorCatEl = document.getElementById('testInspectorCategory');
  const inspectorTitleEl = document.getElementById('testInspectorTitle');
  const inspectorPriceEl = document.getElementById('testInspectorPrice');
  const inspectorDescEl = document.getElementById('testInspectorDesc');
  const inspectorOptsEl = document.getElementById('testInspectorOptions');
  const inspectorAddBtn = document.getElementById('testInspectorAddBtn');

  const orderRestoNameEl = document.getElementById('testOrderRestoName');
  const orderSummaryEl = document.getElementById('testOrderSummary');
  const orderCountEl = document.getElementById('testOrderItemCount');
  const orderTotalEl = document.getElementById('testOrderTotal');
  const serviceModeEl = document.getElementById('testServiceMode');
  const tableRefEl = document.getElementById('testTableRef');
  const paymentMethodEl = document.getElementById('testPaymentMethod');
  const submitBtn = document.getElementById('submitTestOrderBtn');

  const ticketBadgeEl = document.getElementById('testTicketBadge');
  const ticketEmptyEl = document.getElementById('testTicketEmpty');
  const ticketOutputEl = document.getElementById('testTicketOutput');
  const ticketRestoHeaderEl = document.getElementById('testTicketRestoHeader');
  const ticketNumberEl = document.getElementById('testTicketNumber');
  const ticketMetaEl = document.getElementById('testTicketMeta');
  const ticketServiceBannerEl = document.getElementById('testTicketServiceBanner');
  const ticketStatusPillEl = document.getElementById('testTicketStatusPill');
  const ticketItemsEl = document.getElementById('testTicketItems');
  const ticketOrderCountEl = document.getElementById('testTicketOrderCount');
  const ticketPaymentEl = document.getElementById('testTicketPaymentLabel');
  const ticketTotalEl = document.getElementById('testTicketTotal');
  const ticketProgressBarEl = document.getElementById('testTicketProgressBar');
  const step1LabelEl = document.getElementById('testStep1Label');
  const step2LabelEl = document.getElementById('testStep2Label');
  const step3LabelEl = document.getElementById('testStep3Label');
  const ticketActionsEl = document.getElementById('testTicketActions');
  const advanceBtn = document.getElementById('advanceTestTicketBtn');
  const resetBtn = document.getElementById('resetTestOrderBtn');
  const whatsappLinkEl = document.getElementById('sendTestTicketWhatsapp');

  if (!menuList || !orderSummaryEl || !submitBtn) return;

  const categoryLabels = {
    plats: 'Plats du jour',
    grillades: 'Grillades & Braisés',
    boissons: 'Boissons Fraîches',
    desserts: 'Desserts Maison'
  };

  const restaurantsCatalog = {
    palais: {
      name: 'Le Palais du Thiéboudienne • Dakar',
      short: 'Dakar • Plateau',
      dishes: [
        { id: 'thieb', cat: 'plats', name: 'Thiéboudienne Royal', price: 3500, desc: 'Riz cassé parfumé, mérou frais, légumes fondants et tamarin.', options: ['Sauce tamarin + piment doux', 'Piment fort', 'Sans piment'] },
        { id: 'yassa', cat: 'plats', name: 'Poulet Yassa Citron', price: 3500, desc: 'Cuisses de poulet marinées au citron vert et oignons caramélisés.', options: ['Riz blanc', 'Riz + extra oignons', 'Attiéké'] },
        { id: 'dibiterie', cat: 'grillades', name: 'Dibiterie Agneau Braisé', price: 4500, desc: 'Épaule d’agneau grillée au feu de bois, moutarde et oignons.', options: ['À point + piment', 'Bien cuit', 'Extra pain'] },
        { id: 'bissap', cat: 'boissons', name: 'Jus de Bissap 50cl', price: 500, desc: 'Infusion d’hibiscus frais parfumée à la menthe et vanille.', options: ['Très frais', 'Peu sucré', 'Tempéré'] },
        { id: 'bouye', cat: 'boissons', name: 'Jus de Bouye (Baobab)', price: 700, desc: 'Nectar crémeux de fruit de baobab pressé artisanalement.', options: ['Très frais', 'Nature'] },
        { id: 'thiakry', cat: 'desserts', name: 'Thiakry Couscous Sucré', price: 1200, desc: 'Couscous de mil servi avec yaourt velouté, muscade et vanille.', options: ['Vanille & raisins', 'Nature'] }
      ],
      defaults: { yassa: 1, bissap: 1 }
    },
    atelier: {
      name: "L'Atelier Braisé & Alloco • Abidjan",
      short: 'Abidjan • Cocody',
      dishes: [
        { id: 'alloco', cat: 'grillades', name: 'Alloco Poulet Braisé', price: 3000, desc: 'Bananes plantains dorées, poulet fermier braisé et sauce piment.', options: ['Piment doux', 'Piment fort', 'Sans piment'] },
        { id: 'garba', cat: 'plats', name: 'Attiéké Poisson Thon', price: 2500, desc: 'Semoule de manioc fraîche, thon frit, oignons et tomates.', options: ['Piment frais', 'Mayonnaise + piment', 'Nature'] },
        { id: 'kedjenou', cat: 'plats', name: 'Kédjénou de Pintade', price: 4500, desc: 'Pintade mijotée à l’étouffée aux épices douces et aubergines.', options: ['Avec attiéké', 'Avec riz blanc'] },
        { id: 'brochettes', cat: 'grillades', name: 'Brochettes Bœuf Suya', price: 3500, desc: 'Brochettes épicées à la poudre d’arachide grillée.', options: ['Épicé Suya', 'Doux'] },
        { id: 'gnamakoudji', cat: 'boissons', name: 'Gnamakoudji Gingembre 50cl', price: 600, desc: 'Jus de gingembre pressé au citron vert et ananas.', options: ['Très frais', 'Sans sucre ajouté'] },
        { id: 'degue', cat: 'desserts', name: 'Dégué Yaourt & Ananas', price: 1500, desc: 'Perles de mil onctueuses aux dés d’ananas frais de Côte d’Ivoire.', options: ['Frais', 'Extra ananas'] }
      ],
      defaults: { alloco: 1, gnamakoudji: 1 }
    },
    kipe: {
      name: 'Le Gourmet de Kipé • Conakry',
      short: 'Conakry • Kipé',
      dishes: [
        { id: 'mafe', cat: 'plats', name: 'Riz Sauce Arachide (Mafé)', price: 3200, desc: 'Sauce onctueuse à la pâte d’arachide grillée et bœuf fondant.', options: ['Piment vert', 'Sans piment', 'Extra viande'] },
        { id: 'feuille', cat: 'plats', name: 'Sauce Feuilles de Patate', price: 3000, desc: 'Feuilles mijotées à l’huile rouge et poisson fumé traditionnel.', options: ['Avec riz étuvé', 'Avec foutou'] },
        { id: 'capitaine', cat: 'grillades', name: 'Capitaine Braisé Entier', price: 5000, desc: 'Poisson capitaine grillé aux herbes, alloco et citron vert.', options: ['Bien épicé', 'Citron & ail'] },
        { id: 'bissap_gn', cat: 'boissons', name: 'Jus de Bissap Gingembre', price: 600, desc: 'Mélange tonique hibiscus et gingembre pressé.', options: ['Glaçons', 'Sans glaçons'] },
        { id: 'tamarin', cat: 'boissons', name: 'Nectar de Tamarin Frais', price: 700, desc: 'Jus acidulé et rafraîchissant préparé le matin.', options: ['Bien glacé', 'Léger'] },
        { id: 'beignets', cat: 'desserts', name: 'Beignets Banane & Miel', price: 1000, desc: 'Portion de beignets moelleux nappés de miel du Fouta.', options: ['Miel pur', 'Sucre vanillé'] }
      ],
      defaults: { mafe: 1, bissap_gn: 1 }
    },
    etoiles: {
      name: 'Saveurs Étoilées • Cotonou',
      short: 'Cotonou • Haie Vive',
      dishes: [
        { id: 'amiwo', cat: 'plats', name: 'Amiwo Poulet Rôti', price: 3500, desc: 'Pâte rouge parfumée à la tomate et épices, poulet doré au four.', options: ['Sauce tomate pimentée', 'Douce'] },
        { id: 'atchi', cat: 'plats', name: 'Riz Gras & Poisson Braisé', price: 3800, desc: 'Riz cuit au bouillon de tomate, maquereau braisé et légumes.', options: ['Piment noir (Yèbè)', 'Sans piment'] },
        { id: 'ailes', cat: 'grillades', name: 'Ailes Braisées Miel-Piment', price: 3200, desc: '6 ailes caramélisées au barbecue avec frites d’igname.', options: ['Frites igname', 'Alloco'] },
        { id: 'ananas', cat: 'boissons', name: 'Jus Ananas Pain de Sucre', price: 700, desc: 'Pur jus pressé d’ananas béninois sans additifs.', options: ['Glacé', 'Nature'] },
        { id: 'citronnade', cat: 'boissons', name: 'Citronnade Menthe Fraîche', price: 500, desc: 'Citrons verts pressés minute et feuilles de menthe.', options: ['Peu sucrée', 'Classique'] },
        { id: 'salade_fruits', cat: 'desserts', name: 'Salade Mangue & Papaye', price: 1500, desc: 'Dés de fruits tropicaux frais arrosés au citron vert.', options: ['Sans sirop', 'Avec sirop vanille'] }
      ],
      defaults: { amiwo: 1, ananas: 1 }
    }
  };

  let currentRestoKey = restaurantSelectEl ? restaurantSelectEl.value : 'palais';
  let currentCategory = 'all';
  let selectedDishId = null;
  let cart = {};
  let ticketCounter = 100;
  let ticketStage = 0;
  let stageTimer = null;

  function formatFcfa(val) {
    return `${val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA`;
  }

  function getCurrentResto() {
    return restaurantsCatalog[currentRestoKey] || restaurantsCatalog.palais;
  }

  function initRestaurantState(restoKey) {
    currentRestoKey = restaurantsCatalog[restoKey] ? restoKey : 'palais';
    const resto = getCurrentResto();
    cart = {};
    resto.dishes.forEach((dish) => {
      const initQty = (resto.defaults && resto.defaults[dish.id]) ? resto.defaults[dish.id] : 0;
      cart[dish.id] = {
        id: dish.id,
        cat: dish.cat,
        name: dish.name,
        price: dish.price,
        desc: dish.desc,
        options: dish.options || [],
        selectedOption: (dish.options && dish.options[0]) ? dish.options[0] : 'Standard',
        qty: initQty
      };
    });

    const firstDefaultId = resto.dishes.find((d) => cart[d.id].qty > 0)?.id || resto.dishes[0].id;
    selectedDishId = firstDefaultId;
    currentCategory = 'all';

    if (activeRestoBadgeEl) activeRestoBadgeEl.textContent = resto.short;
    if (orderRestoNameEl) orderRestoNameEl.textContent = `Restaurant : ${resto.name}`;
    if (ticketRestoHeaderEl) ticketRestoHeaderEl.textContent = resto.name.toUpperCase();

    syncCategoryTabsUI();
    renderMenuList();
    renderInspector();
    renderOrderSummary();
  }

  function syncCategoryTabsUI() {
    categoryTabs.forEach((tab) => {
      const isActive = tab.getAttribute('data-cat') === currentCategory;
      if (isActive) {
        tab.classList.add('bg-mousse', 'text-creme-pure');
        tab.classList.remove('bg-creme-pure', 'text-mousse-deep', 'border', 'border-mousse/15');
      } else {
        tab.classList.remove('bg-mousse', 'text-creme-pure');
        tab.classList.add('bg-creme-pure', 'text-mousse-deep', 'border', 'border-mousse/15');
      }
    });
  }

  function renderInspector() {
    const item = cart[selectedDishId];
    if (!item || !inspectorEl) return;

    if (inspectorCatEl) {
      inspectorCatEl.textContent = `${categoryLabels[item.cat] || 'Plat'} • ${getCurrentResto().short}`;
    }
    if (inspectorTitleEl) inspectorTitleEl.textContent = item.name;
    if (inspectorPriceEl) inspectorPriceEl.textContent = formatFcfa(item.price);
    if (inspectorDescEl) inspectorDescEl.textContent = item.desc;

    if (inspectorOptsEl) {
      while (inspectorOptsEl.firstChild) {
        inspectorOptsEl.removeChild(inspectorOptsEl.firstChild);
      }
      item.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isChosen = opt === item.selectedOption;
        btn.className = isChosen
          ? 'px-2.5 py-1 rounded-full text-[10px] font-sans font-bold bg-mousse text-creme-pure transition-colors'
          : 'px-2.5 py-1 rounded-full text-[10px] font-sans font-semibold bg-creme text-mousse-deep border border-mousse/15 hover:border-argile transition-colors';
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          item.selectedOption = opt;
          renderInspector();
          renderOrderSummary();
        });
        inspectorOptsEl.appendChild(btn);
      });
    }
  }

  function renderMenuList() {
    while (menuList.firstChild) {
      menuList.removeChild(menuList.firstChild);
    }

    const resto = getCurrentResto();
    const visibleDishes = resto.dishes.filter((d) => currentCategory === 'all' || d.cat === currentCategory);

    visibleDishes.forEach((dish) => {
      const state = cart[dish.id];
      const isSelected = dish.id === selectedDishId;

      const row = document.createElement('div');
      row.className = `test-menu-row rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer transition-all border ${
        isSelected
          ? 'bg-creme-pure border-argile shadow-md ring-1 ring-argile/30'
          : 'bg-creme-pure border-mousse/10 hover:border-argile/50'
      }`;
      row.setAttribute('data-dish-id', dish.id);

      const left = document.createElement('div');
      left.className = 'min-w-0 flex-1';

      const nameDiv = document.createElement('div');
      nameDiv.className = 'text-xs font-sans font-bold text-mousse-deep truncate';
      nameDiv.textContent = dish.name;

      const metaDiv = document.createElement('div');
      metaDiv.className = 'flex items-center gap-2 text-[11px] font-sans mt-0.5';

      const priceSpan = document.createElement('span');
      priceSpan.className = 'text-argile font-bold tabular-nums';
      priceSpan.textContent = formatFcfa(dish.price);

      const catSpan = document.createElement('span');
      catSpan.className = 'text-[10px] text-charbon/55 truncate';
      catSpan.textContent = `• ${categoryLabels[dish.cat] || dish.cat}`;

      metaDiv.appendChild(priceSpan);
      metaDiv.appendChild(catSpan);
      left.appendChild(nameDiv);
      left.appendChild(metaDiv);

      const controls = document.createElement('div');
      controls.className = 'flex items-center gap-1.5 flex-shrink-0';

      const minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.className = 'test-qty-minus w-7 h-7 rounded-full bg-mousse/10 hover:bg-mousse hover:text-creme-pure text-mousse-deep text-xs font-bold transition-colors';
      minusBtn.setAttribute('aria-label', `Retirer ${dish.name}`);
      minusBtn.textContent = '−';

      const qtySpan = document.createElement('span');
      qtySpan.className = 'test-qty-val w-5 text-center text-xs font-sans font-extrabold text-mousse-deep tabular-nums';
      qtySpan.textContent = state.qty.toString();

      const plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.className = 'test-qty-plus w-7 h-7 rounded-full bg-argile text-creme-pure hover:bg-argile-hover text-xs font-bold transition-colors';
      plusBtn.setAttribute('aria-label', `Ajouter ${dish.name}`);
      plusBtn.textContent = '+';

      minusBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedDishId = dish.id;
        if (state.qty > 0) {
          state.qty--;
        }
        renderMenuList();
        renderInspector();
        renderOrderSummary();
      });

      plusBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedDishId = dish.id;
        if (state.qty < 20) {
          state.qty++;
        }
        renderMenuList();
        renderInspector();
        renderOrderSummary();
      });

      row.addEventListener('click', () => {
        selectedDishId = dish.id;
        renderMenuList();
        renderInspector();
      });

      controls.appendChild(minusBtn);
      controls.appendChild(qtySpan);
      controls.appendChild(plusBtn);
      row.appendChild(left);
      row.appendChild(controls);
      menuList.appendChild(row);
    });
  }

  function renderOrderSummary() {
    while (orderSummaryEl.firstChild) {
      orderSummaryEl.removeChild(orderSummaryEl.firstChild);
    }

    const activeItems = Object.values(cart).filter((item) => item.qty > 0);
    const totalCount = activeItems.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = activeItems.reduce((sum, item) => sum + (item.qty * item.price), 0);

    if (orderCountEl) {
      orderCountEl.textContent = `${totalCount} ${totalCount > 1 ? 'articles' : 'article'}`;
    }
    if (orderTotalEl) {
      orderTotalEl.textContent = formatFcfa(totalAmount);
    }

    if (activeItems.length === 0) {
      const emptyMsg = document.createElement('div');
      emptyMsg.className = 'text-creme-darker/60 text-center py-8';
      emptyMsg.textContent = 'Ajoutez au moins un plat depuis le menu à gauche.';
      orderSummaryEl.appendChild(emptyMsg);
      submitBtn.disabled = true;
      submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
      return;
    }

    submitBtn.disabled = false;
    submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');

    activeItems.forEach((item) => {
      const line = document.createElement('div');
      line.className = 'flex items-start justify-between gap-2 border-b border-white/10 pb-2 last:border-b-0 last:pb-0';

      const leftWrap = document.createElement('div');
      leftWrap.className = 'min-w-0';

      const title = document.createElement('div');
      title.className = 'text-creme-pure font-semibold truncate';
      title.textContent = `${item.qty}× ${item.name}`;

      const sub = document.createElement('div');
      sub.className = 'text-[10px] text-creme-darker/65 truncate';
      sub.textContent = `${formatFcfa(item.price)} / u • ${item.selectedOption}`;

      leftWrap.appendChild(title);
      leftWrap.appendChild(sub);

      const right = document.createElement('span');
      right.className = 'text-emerald-300 font-bold tabular-nums flex-shrink-0';
      right.textContent = formatFcfa(item.qty * item.price);

      line.appendChild(leftWrap);
      line.appendChild(right);
      orderSummaryEl.appendChild(line);
    });
  }

  function updateTicketStage(stageIdx) {
    ticketStage = Math.min(3, Math.max(1, stageIdx));
    const stages = [
      null,
      { pill: 'Reçu Cuisine', pct: '33%', pillBg: 'bg-argile', btnLabel: 'Passer en préparation →' },
      { pill: 'En préparation', pct: '68%', pillBg: 'bg-amber-600', btnLabel: 'Marquer prêt pour service →' },
      { pill: 'Prêt ✓', pct: '100%', pillBg: 'bg-emerald-600', btnLabel: 'Service terminé ✓' }
    ];
    const current = stages[ticketStage];
    if (!current) return;

    if (ticketStatusPillEl) {
      ticketStatusPillEl.textContent = current.pill;
      ticketStatusPillEl.className = `px-2.5 py-0.5 rounded-full ${current.pillBg} text-creme-pure text-[9px] font-sans font-bold uppercase flex-shrink-0`;
    }
    if (ticketProgressBarEl) {
      ticketProgressBarEl.style.width = current.pct;
    }
    if (step1LabelEl) step1LabelEl.className = ticketStage >= 1 ? 'text-argile' : '';
    if (step2LabelEl) step2LabelEl.className = ticketStage >= 2 ? 'text-amber-600' : '';
    if (step3LabelEl) step3LabelEl.className = ticketStage >= 3 ? 'text-emerald-600' : '';
    if (advanceBtn) {
      advanceBtn.textContent = current.btnLabel;
      advanceBtn.disabled = ticketStage >= 3;
      advanceBtn.classList.toggle('opacity-60', ticketStage >= 3);
    }
  }

  function generateTicket() {
    const activeItems = Object.values(cart).filter((item) => item.qty > 0);
    if (activeItems.length === 0) return;

    if (stageTimer) {
      clearInterval(stageTimer);
      stageTimer = null;
    }

    const resto = getCurrentResto();
    ticketCounter++;
    const ticketId = `#CMD-${ticketCounter}`;
    const totalCount = activeItems.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = activeItems.reduce((sum, item) => sum + (item.qty * item.price), 0);
    const serviceMode = serviceModeEl ? serviceModeEl.value : 'Sur place';
    const rawRef = tableRefEl ? tableRefEl.value.trim() : '';
    const tableRef = rawRef || 'Client';
    const paymentLabel = paymentMethodEl ? paymentMethodEl.value : 'Wave (1-clic)';
    const now = new Date();
    const dd = now.getDate().toString().padStart(2, '0');
    const mm = (now.getMonth() + 1).toString().padStart(2, '0');
    const yy = now.getFullYear().toString().slice(-2);
    const hh = now.getHours().toString().padStart(2, '0');
    const min = now.getMinutes().toString().padStart(2, '0');
    const dateTimeStr = `${dd}/${mm}/${yy} ${hh}:${min}`;

    if (ticketBadgeEl) {
      ticketBadgeEl.textContent = 'Ticket Actif ✓';
      ticketBadgeEl.className = 'text-[11px] font-sans font-bold text-emerald-400 tabular-nums';
    }
    if (ticketRestoHeaderEl) ticketRestoHeaderEl.textContent = resto.name.toUpperCase();
    if (ticketNumberEl) ticketNumberEl.textContent = `Commande ${ticketId}`;
    if (ticketMetaEl) ticketMetaEl.textContent = `${dateTimeStr} • ${tableRef}`;
    if (ticketServiceBannerEl) ticketServiceBannerEl.textContent = serviceMode.toUpperCase();
    if (ticketOrderCountEl) {
      ticketOrderCountEl.textContent = `${totalCount} ${totalCount > 1 ? 'articles' : 'article'}`;
    }
    if (ticketPaymentEl) ticketPaymentEl.textContent = `TOTAL (${paymentLabel})`;
    if (ticketTotalEl) ticketTotalEl.textContent = formatFcfa(totalAmount);

    if (ticketItemsEl) {
      while (ticketItemsEl.firstChild) {
        ticketItemsEl.removeChild(ticketItemsEl.firstChild);
      }
      activeItems.forEach((item) => {
        const li = document.createElement('li');
        li.className = 'space-y-0.5';

        const titleRow = document.createElement('div');
        titleRow.className = 'font-extrabold uppercase tracking-wide text-charbon';
        titleRow.textContent = `${item.qty} x ${item.name.toUpperCase()}`;

        const optRow = document.createElement('div');
        optRow.className = 'text-[10px] font-sans font-semibold text-charbon/75 pl-3';
        optRow.textContent = `*** ${item.selectedOption}`;

        const priceRow = document.createElement('div');
        priceRow.className = 'flex items-center justify-between text-[11px] text-charbon/70 pl-3 tabular-nums';

        const unitSpan = document.createElement('span');
        unitSpan.textContent = `Prix unit. : ${formatFcfa(item.price)}`;

        const lineTotalSpan = document.createElement('span');
        lineTotalSpan.className = 'font-bold text-mousse-deep';
        lineTotalSpan.textContent = `Total : ${formatFcfa(item.qty * item.price)}`;

        priceRow.appendChild(unitSpan);
        priceRow.appendChild(lineTotalSpan);
        li.appendChild(titleRow);
        li.appendChild(optRow);
        li.appendChild(priceRow);
        ticketItemsEl.appendChild(li);
      });
    }

    if (whatsappLinkEl) {
      const receiptItems = activeItems.map((item) => (
        `*${item.qty} x ${item.name.toUpperCase()}*\n   *** ${item.selectedOption}\n   Prix unit. : ${formatFcfa(item.price)} | Total : ${formatFcfa(item.qty * item.price)}`
      )).join('\n\n');

      const receiptLines = [
        `🧾 *${resto.name.toUpperCase()}*`,
        '--------------------------------',
        `Date : ${dateTimeStr}`,
        `Commande N° : *${ticketId}* | ${tableRef}`,
        '--------------------------------',
        `        *${serviceMode.toUpperCase()}*`,
        '--------------------------------',
        receiptItems,
        '--------------------------------',
        `Nombre de commandes : *${totalCount}* (${totalCount > 1 ? 'articles' : 'article'})`,
        `*TOTAL À PAYER : ${formatFcfa(totalAmount)}*`,
        `Paiement : ${paymentLabel} • 0% comm.`,
        '--------------------------------',
        'Merci ! Votre commande est transmise en cuisine.'
      ];
      whatsappLinkEl.href = `https://wa.me/221776347443?text=${encodeURIComponent(receiptLines.join('\n'))}`;
    }

    if (ticketEmptyEl) ticketEmptyEl.classList.add('hidden');
    if (ticketOutputEl) ticketOutputEl.classList.remove('hidden');
    if (ticketActionsEl) ticketActionsEl.classList.remove('hidden');

    updateTicketStage(1);
    stageTimer = setInterval(() => {
      if (ticketStage < 3) {
        updateTicketStage(ticketStage + 1);
      } else {
        clearInterval(stageTimer);
        stageTimer = null;
      }
    }, 1800);
  }

  if (restaurantSelectEl) {
    restaurantSelectEl.addEventListener('change', () => {
      initRestaurantState(restaurantSelectEl.value);
    });
  }

  categoryTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      currentCategory = tab.getAttribute('data-cat') || 'all';
      syncCategoryTabsUI();
      renderMenuList();
    });
  });

  if (menuBadgeBtn) {
    menuBadgeBtn.addEventListener('click', () => {
      currentCategory = 'all';
      syncCategoryTabsUI();
      renderMenuList();
      if (inspectorEl) {
        inspectorEl.classList.add('ring-2', 'ring-argile');
        setTimeout(() => inspectorEl.classList.remove('ring-2', 'ring-argile'), 450);
      }
    });
  }

  if (inspectorAddBtn) {
    inspectorAddBtn.addEventListener('click', () => {
      const item = cart[selectedDishId];
      if (!item) return;
      if (item.qty < 20) item.qty++;
      renderMenuList();
      renderOrderSummary();
    });
  }

  submitBtn.addEventListener('click', generateTicket);

  if (advanceBtn) {
    advanceBtn.addEventListener('click', () => {
      if (ticketStage < 3) {
        updateTicketStage(ticketStage + 1);
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (stageTimer) {
        clearInterval(stageTimer);
        stageTimer = null;
      }
      if (ticketEmptyEl) ticketEmptyEl.classList.remove('hidden');
      if (ticketOutputEl) ticketOutputEl.classList.add('hidden');
      if (ticketActionsEl) ticketActionsEl.classList.add('hidden');
      if (ticketBadgeEl) {
        ticketBadgeEl.textContent = 'En attente';
        ticketBadgeEl.className = 'text-[11px] font-sans font-bold text-creme-darker/60 tabular-nums';
      }
    });
  }

  initRestaurantState(currentRestoKey);
}
