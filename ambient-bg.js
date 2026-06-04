// ===== AMBIENT BG PARTICLE GENERATOR =====
// Creates floating sunflower petals, sparkles and glowing dots
// that drift slowly upward with gentle swaying.
(function() {
  if (typeof window === 'undefined') return;

  function createParticle() {
    var el = document.createElement('span');
    var kind = (Math.random() * 5) | 0; // 5 variations for visual variety

    if (kind <= 1) {
      // soft golden petal (higher probability — 40%)
      el.className = 'ambient-particle p-petal';
    } else if (kind === 2) {
      // star sparkle ✦
      el.className = 'ambient-particle p-star';
      el.textContent = '✦';
    } else if (kind === 3) {
      // glitter dot ✨
      el.className = 'ambient-particle p-dot';
      el.textContent = '✨';
    } else {
      // small glowing round dot
      el.className = 'ambient-particle p-round';
    }

    // Randomise per-particle parameters via CSS custom properties
    var dur   = 20 + Math.random() * 18;   // 20-38s float duration (very slow)
    var sway  = 12 + Math.random() * 30;    // 12-42px lateral sway
    var swayD = 4 + Math.random() * 6;      // 4-10s sway cycle
    var delay = -(Math.random() * 30);      // stagger so they don't all start at the bottom
    var x     = Math.random() * 96;         // horizontal position
    var peak  = 0.3 + Math.random() * 0.35; // peak opacity 0.3-0.65 (subtle)
    var scale = 0.7 + Math.random() * 0.6;  // size variation 70-130%

    // For petals, randomise rotation start for organic look
    if (kind <= 1) {
      var initRot = Math.floor(Math.random() * 360);
      el.style.setProperty('--ap-init-rot', initRot + 'deg');
      // vary petal size
      var pw = 10 + Math.random() * 10;
      var ph = pw * (1.1 + Math.random() * 0.5);
      el.style.width = pw + 'px';
      el.style.height = ph + 'px';
    }

    el.style.left = x + '%';
    el.style.animationDuration = dur.toFixed(1) + 's, ' + swayD.toFixed(1) + 's';
    el.style.animationDelay = delay.toFixed(1) + 's, ' + (delay * 0.5).toFixed(1) + 's';
    el.style.setProperty('--ap-peak', peak.toFixed(2));
    el.style.setProperty('--ap-sway', (Math.random() > 0.5 ? sway : -sway).toFixed(1) + 'px');
    el.style.transform = 'scale(' + scale.toFixed(2) + ')';

    return el;
  }

  window.initAmbientBackground = function() {
    var layer = document.getElementById('ambient-bg');
    if (!layer) return;
    if (layer.childElementCount > 0) return; // already initialised
    // Fewer particles on small screens for performance
    var count = window.innerWidth < 480 ? 30 : 50;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      frag.appendChild(createParticle());
    }
    layer.appendChild(frag);
  };
})();
