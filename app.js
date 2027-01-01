const video = document.getElementById('hero-video');
const soundToggle = document.getElementById('sound-toggle');
const soundLabel = document.getElementById('sound-label');
const playToggle = document.getElementById('play-toggle');
const playIcon = document.getElementById('play-icon');
const beatReadout = document.getElementById('beat-readout');
const timeReadout = document.getElementById('time-readout');
const beatPips = Array.from(document.querySelectorAll('.beat-pip'));

const LOOP_SECONDS = 8.0;
const BEATS = 16;

function sectionNameForBeat(beat) {
  if (beat < 4) return 'IGNITION';
  if (beat < 8) return 'RESONANCE';
  if (beat < 12) return 'CONVERGENCE';
  return 'RISE';
}

function updateTimeline() {
  const t = video.currentTime % LOOP_SECONDS;
  const activeBeat = Math.min(BEATS - 1, Math.floor((t / LOOP_SECONDS) * BEATS));
  const beatStr = String(activeBeat + 1).padStart(2, '0');
  beatReadout.textContent = `BEAT ${beatStr} / 16 · ${sectionNameForBeat(activeBeat)}`;
  timeReadout.textContent = `${t.toFixed(2)}s / 8.00s`;

  beatPips.forEach((pip, idx) => {
    pip.classList.toggle('is-active', idx === activeBeat);
    pip.classList.toggle('is-past', idx < activeBeat);
  });
}

function setMuted(muted) {
  video.muted = muted;
  soundToggle.setAttribute('aria-pressed', String(!muted));
  soundLabel.textContent = muted ? 'Enable Soundtrack' : 'Mute Soundtrack';
  if (!muted && video.paused) {
    video.play().catch(() => {});
  }
}

function togglePlay() {
  if (video.paused) {
    video.play().catch(() => {});
  } else {
    video.pause();
  }
}

soundToggle.addEventListener('click', () => setMuted(!video.muted));
playToggle.addEventListener('click', togglePlay);

video.addEventListener('play', () => {
  playToggle.setAttribute('aria-pressed', 'false');
  playToggle.setAttribute('aria-label', 'Pause video');
  playIcon.textContent = '❚❚';
});

video.addEventListener('pause', () => {
  playToggle.setAttribute('aria-pressed', 'true');
  playToggle.setAttribute('aria-label', 'Play video');
  playIcon.textContent = '▶';
});

beatPips.forEach((pip) => {
  pip.addEventListener('click', () => {
    const idx = Number(pip.dataset.beat || 0);
    video.currentTime = (idx / BEATS) * LOOP_SECONDS;
    updateTimeline();
  });
});

let rafId = null;
function tick() {
  updateTimeline();
  rafId = requestAnimationFrame(tick);
}
tick();

window.addEventListener('keydown', (e) => {
  if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
  if (e.code === 'Space' && e.target === document.body) {
    e.preventDefault();
    togglePlay();
  } else if (e.key === 'm' || e.key === 'M') {
    setMuted(!video.muted);
  }
});

// Accessible tablists with hidden="until-found" + beforematch sync
document.querySelectorAll('.tabs-wrap').forEach((wrap) => {
  const tabs = Array.from(wrap.querySelectorAll('[role="tab"]'));
  const panels = Array.from(wrap.querySelectorAll('[role="tabpanel"]'));

  function selectTab(targetTab) {
    tabs.forEach((tab, idx) => {
      const selected = tab === targetTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = panels[idx];
      if (selected) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', 'until-found');
      }
    });
  }

  tabs.forEach((tab, idx) => {
    tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const next = tabs[(idx + dir + tabs.length) % tabs.length];
        selectTab(next);
        next.focus();
      }
    });
    panels[idx].addEventListener('beforematch', () => selectTab(tab));
  });
});

// Populate key snippets + full .blood source
document.getElementById('snippet-score').textContent = `let drums = audio.Rack.braun_kit().tight(0.72).punch(0.85)
let bass  = audio.Rack.warm_analog_sub().warm(0.82).grit(0.28).punch(0.65)
let pluck = audio.Rack.glass_fm_pluck().bright(0.72).room(0.45).tight(0.55)
let riser = audio.Rack.tension_riser().bright(0.65).room(0.5)

sc.drums(drums, .Kick,      1u32, 4u32, "x...x...x...x...", "9...8...9...8...")
sc.drums(drums, .ClosedHat, 1u32, 4u32, "..x...x...x...x.", "5...6...5...6...")
sc.bass(bass,   1u32, 1u32, "1...~...~...~...", "8...............", 2, 14.0)
sc.pluck(pluck, 1u32, 2u32, "1.3.5.7.5.3.1.5.", "7.5.7.6.8.5.6.7.", 4)
sc.riser_ns(riser, grid.bars_ns(3u32), LOOP_NS, -13.0)

sc.bounce_loop(audio.KitBank.empty(), audio.LoopSpec.bars(grid, 4u32, 1u32))`;

document.getElementById('snippet-visual').textContent = `let water = bloodshot.gpu.InkWater.new()
    .with_drop(CX, CY)
    .boosted(1.45, r.settings.pulse_boost)
    .looped(LOOP_S)
    .stirred(0.25 + kick * 0.5 + drop * 0.25)
    .with_pulse(0, wrapped_pulse(CX, CY, 0.0, t_s, 1.0))
    .with_pulse(2, wrapped_pulse(CX, CY, 4.0, t_s, 0.95))
stage.ink_water(stage.canvas, water, t_s)

sk.radial_spectrum(r.spectrum, sample.t_ns, spec_r, bloodshot.AudioPlot {
    x: CX, y: CY, scale: 112.0 * r.settings.spectrum_gain
    ink: with_a(CRIMSON, 0.96), stroke: 2.6
})`;

const fullSourceEl = document.getElementById('full-source');
fetch('source/crimson_orbit.blood')
  .then((res) => (res.ok ? res.text() : Promise.reject(new Error('Not found'))))
  .then((text) => {
    fullSourceEl.textContent = text;
  })
  .catch(() => {
    fullSourceEl.textContent = '// Download source/crimson_orbit.blood to inspect the full film.';
  });

const copyBtn = document.getElementById('copy-source');
copyBtn.addEventListener('click', () => {
  navigator.clipboard?.writeText(fullSourceEl.textContent || '').then(() => {
    const prev = copyBtn.textContent;
    copyBtn.textContent = 'Copied';
    setTimeout(() => {
      copyBtn.textContent = prev;
    }, 1500);
  }).catch(() => {});
});
