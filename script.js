// Interacciones y detalles animados de la invitación.
const welcome = document.getElementById("welcome");
const invitation = document.getElementById("invitation");
const openButton = document.getElementById("openInvitation");

// La apertura ocurre primero; luego aparece la tarjeta.
openButton.addEventListener("click", () => {
  if (welcome.classList.contains("opened")) return;
  welcome.classList.add("opened");
  window.setTimeout(() => {
    invitation.classList.add("visible");
    invitation.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 1050);
});

// Nieve ligera creada con CSS: no requiere librerías externas.
const snowContainer = document.getElementById("snow");
const snowSymbols = ["❄", "❅", "✧"];
const snowCount = window.matchMedia("(max-width: 600px)").matches ? 24 : 42;

for (let i = 0; i < snowCount; i++) {
  const flake = document.createElement("span");
  flake.className = "snowflake-fall";
  flake.textContent = snowSymbols[Math.floor(Math.random() * snowSymbols.length)];
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${8 + Math.random() * 12}px`;
  flake.style.animationDuration = `${7 + Math.random() * 10}s`;
  flake.style.animationDelay = `${-Math.random() * 16}s`;
  flake.style.setProperty("--drift", `${-35 + Math.random() * 70}px`);
  snowContainer.appendChild(flake);
}
