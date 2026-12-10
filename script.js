const invitation = document.getElementById("invitation");
const entryGate = document.getElementById("entryGate");
const blowButton = document.getElementById("blowButton");
const envelopeButton = document.getElementById("invitationEnvelope");
const invitationCard = document.getElementById("invitationCard");
const invitationCloseButton = document.getElementById("invitationClose");
const glitterField = document.getElementById("glitterField");
const cardEffects = document.getElementById("cardEffects");
const danceVideo = document.querySelector(".couple-dancer");
const glitterBombs = Array.from(document.querySelectorAll(".glitter-bomb"));
const fullGlitter = document.querySelector(".full-glitter");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const unsupportedVideoSources = new Set();

function playVideo(video) {
  const source = video.currentSrc || video.src;
  if (unsupportedVideoSources.has(source)) return;

  const playRequest = video.play();
  if (playRequest) {
    playRequest.catch((error) => {
      if (error.name === "AbortError") return;
      if (error.name === "NotSupportedError" && video.poster) {
        unsupportedVideoSources.add(source);
        console.warn("Invitation video format is unsupported; showing its poster instead.", error);
        return;
      }
      console.error("Unable to play invitation video.", error);
    });
  }
}

function playDanceVideo() {
  if (!danceVideo) return;
  if (danceVideo.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
    danceVideo.addEventListener("loadeddata", () => {
      if (danceVideo.paused) playVideo(danceVideo);
    }, { once: true });
  }
  playVideo(danceVideo);
}

if (entryGate) {
  entryGate.addEventListener("click", () => {
    if (entryGate.disabled) return;

    if (document.fullscreenEnabled && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch((error) => {
        console.info("Fullscreen is unavailable; continuing in the browser window.", error);
      });
    }

    entryGate.disabled = true;
    invitation.removeAttribute("inert");
    invitation.removeAttribute("aria-hidden");
    entryGate.classList.add("is-closing");

    if (fullGlitter && !prefersReducedMotion.matches) {
      playVideo(fullGlitter);
    }
    window.setTimeout(() => blowButton.focus(), prefersReducedMotion.matches ? 0 : 450);
  });
} else if (fullGlitter && !prefersReducedMotion.matches) {
  playVideo(fullGlitter);
}

if (danceVideo) {
  danceVideo.playbackRate = 1;
  danceVideo.addEventListener("loadedmetadata", () => {
    danceVideo.playbackRate = 1;
  });
}

if (cardEffects) {
  const flowerGlyphs = ["✿", "❀", "✿", "❁"];
  const flowerColors = ["#d5a74e", "#c9786f", "#e8cf8e", "#bb8351"];

  for (let i = 0; i < 7; i += 1) {
    const flower = document.createElement("span");
    const duration = 5 + Math.random() * 2.5;
    flower.className = "falling-flower";
    flower.textContent = flowerGlyphs[i % flowerGlyphs.length];
    flower.style.setProperty("--left", `${6 + Math.random() * 88}%`);
    flower.style.setProperty("--size", `${11 + Math.random() * 7}px`);
    flower.style.setProperty("--color", flowerColors[i % flowerColors.length]);
    flower.style.setProperty("--drift", `${Math.round(Math.random() * 52 - 26)}px`);
    flower.style.setProperty("--duration", `${duration.toFixed(2)}s`);
    flower.style.setProperty("--delay", `${(-Math.random() * duration).toFixed(2)}s`);
    cardEffects.appendChild(flower);
  }

  for (let i = 0; i < 20; i += 1) {
    const glitter = document.createElement("span");
    const duration = 2.8 + Math.random() * 2.2;
    glitter.className = "falling-glitter";
    glitter.style.setProperty("--left", `${4 + Math.random() * 92}%`);
    glitter.style.setProperty("--size", `${4 + Math.random() * 6}px`);
    glitter.style.setProperty("--drift", `${Math.round(Math.random() * 42 - 21)}px`);
    glitter.style.setProperty("--duration", `${duration.toFixed(2)}s`);
    glitter.style.setProperty("--delay", `${(-Math.random() * duration).toFixed(2)}s`);
    cardEffects.appendChild(glitter);
  }
}

function updateCardEffectDistance() {
  if (cardEffects) {
    cardEffects.style.setProperty("--fall-distance", `${cardEffects.clientHeight + 40}px`);
  }
}

function showInvitationCard(modal) {
  if (modal) {
    invitationCard.showModal();
  } else {
    invitationCard.show();
  }
  updateCardEffectDistance();
}

let revealed = false;

function createGlitter(count = 70) {
  const colors = ["#e0bd70", "#f2df9d", "#bd5960", "#f6eee0"];

  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement("i");
    particle.className = "particle";
    const angle = -155 + Math.random() * 130;
    const distance = 180 + Math.random() * Math.min(window.innerWidth * 0.75, 650);
    const radians = angle * Math.PI / 180;

    particle.style.setProperty("--size", `${2 + Math.random() * 5}px`);
    particle.style.setProperty("--color", colors[Math.floor(Math.random() * colors.length)]);
    particle.style.setProperty("--duration", `${1.1 + Math.random() * 1.8}s`);
    particle.style.setProperty("--x", `${Math.cos(radians) * distance}px`);
    particle.style.setProperty("--y", `${Math.sin(radians) * distance - Math.random() * 180}px`);
    particle.style.setProperty("--r", `${180 + Math.random() * 720}deg`);
    particle.style.animationDelay = `${Math.random() * 0.32}s`;
    glitterField.appendChild(particle);
    particle.addEventListener("animationend", () => particle.remove());
  }
}

function revealInvitation() {
  if (revealed) return;
  revealed = true;

  invitation.classList.add("blowing");
  if (!prefersReducedMotion.matches) {
    glitterBombs.forEach(playVideo);
    createGlitter(window.innerWidth <= 760 ? 55 : 100);
  }

  window.setTimeout(() => {
    invitation.classList.add("revealed");
    if (danceVideo) {
      window.setTimeout(playDanceVideo, prefersReducedMotion.matches ? 0 : 350);
    }
    if (fullGlitter) {
      window.setTimeout(() => fullGlitter.pause(), 160);
    }
    window.setTimeout(() => glitterBombs.forEach((video) => video.pause()), prefersReducedMotion.matches ? 50 : 2600);
    if (window.matchMedia("(max-width: 760px)").matches) {
      document.documentElement.classList.add("invitation-open");
      document.body.classList.add("invitation-open");
    } else {
      showInvitationCard(false);
    }
  }, 780);
}

blowButton.addEventListener("click", revealInvitation);

envelopeButton.addEventListener("click", () => {
  if (!invitation.classList.contains("revealed") || invitation.classList.contains("envelope-open")) return;
  invitation.classList.add("envelope-open");
  envelopeButton.setAttribute("aria-expanded", "true");

  const openCard = () => showInvitationCard(true);
  if (prefersReducedMotion.matches) {
    openCard();
  } else {
    window.setTimeout(openCard, 360);
  }
});

invitationCard.addEventListener("close", () => {
  invitation.classList.remove("envelope-open");
  envelopeButton.setAttribute("aria-expanded", "false");
});

window.addEventListener("resize", () => {
  if (invitationCard.open) {
    updateCardEffectDistance();
  }
});

invitationCloseButton.addEventListener("click", () => invitationCard.close());

invitation.addEventListener("dblclick", revealInvitation);
