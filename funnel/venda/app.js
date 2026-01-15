// A/B headline
const headlines = [
  "Precisa resolver dinheiro agora?",
  "Um plano direto para fazer R$200 em até 48h"
];

document.getElementById("headline").innerText =
  headlines[Math.floor(Math.random() * headlines.length)];

// Copy dinâmica por horário
const hour = new Date().getHours();
const copy = document.getElementById("time-copy");

if (hour < 12) copy.innerText = "Resolva isso ainda hoje.";
else if (hour < 18) copy.innerText = "Ainda dá tempo de agir hoje.";
else copy.innerText = "Comece agora e acorde com um plano claro.";
