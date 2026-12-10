const invitation = document.getElementById("invitation");
const blowButton = document.getElementById("blowButton");
const envelopeButton = document.getElementById("invitationEnvelope");
const invitationCard = document.getElementById("invitationCard");
const invitationCloseButton = document.getElementById("invitationClose");
const glitterField = document.getElementById("glitterField");
const cardEffects = document.getElementById("cardEffects");
const danceVideo = document.querySelector(".couple-dancer");
document.querySelectorAll(".glitter-bomb").forEach((glitterBomb) => {
  glitterBomb.play().catch(() => {});
});

const fullGlitter = document.querySelector(".full-glitter");
if (fullGlitter) {
  fullGlitter.play().catch(() => {});
}

if (danceVideo) {
  danceVideo.playbackRate = 0.9;
  danceVideo.addEventListener("loadedmetadata", () => {
    danceVideo.playbackRate = 0.9;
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
  createGlitter(window.innerWidth < 700 ? 90 : 150);

  window.setTimeout(() => {
    invitation.classList.add("revealed");
    if (window.matchMedia("(max-width: 760px)").matches) {
      document.documentElement.classList.add("invitation-open");
      document.body.classList.add("invitation-open");
    } else {
      invitationCard.show();
    }
  }, 780);
}

blowButton.addEventListener("click", revealInvitation);

envelopeButton.addEventListener("click", () => {
  if (!invitation.classList.contains("revealed") || invitation.classList.contains("envelope-open")) return;
  invitation.classList.add("envelope-open");
  envelopeButton.setAttribute("aria-expanded", "true");

  const openCard = () => invitationCard.showModal();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    openCard();
  } else {
    window.setTimeout(openCard, 360);
  }
});

invitationCard.addEventListener("close", () => {
  invitation.classList.remove("envelope-open");
  envelopeButton.setAttribute("aria-expanded", "false");
});

invitationCloseButton.addEventListener("click", () => invitationCard.close());

invitation.addEventListener("dblclick", revealInvitation);
