const invitation = document.getElementById("invitation");
const blowButton = document.getElementById("blowButton");
const envelopeButton = document.getElementById("invitationEnvelope");
const invitationCard = document.getElementById("invitationCard");
const invitationCloseButton = document.getElementById("invitationClose");
const glitterField = document.getElementById("glitterField");
const danceVideo = document.querySelector(".couple-dancer");
document.querySelectorAll(".glitter-bomb").forEach((glitterBomb) => {
  glitterBomb.play().catch(() => {});
});

const fullGlitter = document.querySelector(".full-glitter");
if (fullGlitter) {
  fullGlitter.play().catch(() => {});
}

if (danceVideo) {
  danceVideo.playbackRate = 0.6;
  danceVideo.addEventListener("loadedmetadata", () => {
    danceVideo.playbackRate = 0.6;
  });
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
