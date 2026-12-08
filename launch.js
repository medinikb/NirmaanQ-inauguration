const ceremony = document.querySelector('.ceremony');
const heading = ceremony.querySelector('header');
const launch = document.querySelector('#launch');
const artworkLink = document.querySelector('#artwork-link');
const status = document.querySelector('#status');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const holdSeconds = Number(artworkLink.dataset.holdSeconds);
const scissorsTravelMs = 520;
const curtainOpeningMs = 900;
let phase = 'ready';
let pendingStep;

function resetCeremony() {
  window.clearTimeout(pendingStep);
  phase = 'ready';
  const focusWasOnArtwork = document.activeElement === artworkLink;
  ceremony.classList.remove('is-cutting', 'is-open', 'is-revealed');
  heading.hidden = false;
  launch.hidden = false;
  artworkLink.inert = true;
  status.textContent = '';
  if (focusWasOnArtwork) launch.focus();
}

function openCurtain() {
  ceremony.classList.add('is-open');
  pendingStep = window.setTimeout(startLaunchHold, reducedMotion.matches ? 0 : curtainOpeningMs);
}

function startLaunchHold() {
  const focusWasOnLaunch = document.activeElement === launch;
  ceremony.classList.add('is-revealed');
  heading.hidden = true;
  artworkLink.inert = false;
  launch.hidden = true;
  if (focusWasOnLaunch) artworkLink.focus();
  status.textContent = `NirmaanQ opens automatically in ${holdSeconds} seconds.`;
  pendingStep = window.setTimeout(() => window.location.assign(artworkLink.href), holdSeconds * 1000);
}

launch.addEventListener('click', () => {
  if (phase === 'cutting') return;

  phase = 'cutting';
  status.textContent = 'Cutting the ribbon…';
  ceremony.classList.add('is-cutting');
  pendingStep = window.setTimeout(openCurtain, reducedMotion.matches ? 0 : scissorsTravelMs);
});

// Reset the ceremony when the browser restores the page after Back.
window.addEventListener('pagehide', () => window.clearTimeout(pendingStep));
window.addEventListener('pageshow', (event) => {
  if (event.persisted) resetCeremony();
});

ceremony.classList.add('is-ready');
resetCeremony();
