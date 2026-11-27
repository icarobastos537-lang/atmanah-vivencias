const button = document.querySelector("#iniciar");
const timer = document.querySelector("#tempo");
const status = document.querySelector("#estado");
let interval;
let endsAt = 0;

function finish(message) {
  clearInterval(interval);
  endsAt = 0;
  status.textContent = message;
  button.textContent = "Iniciar pausa";
}

function updateTimer() {
  const remaining = Math.max(0, Math.ceil((endsAt - performance.now()) / 1000));
  timer.textContent = remaining === 60 ? "1:00" : "0:" + String(remaining).padStart(2, "0");
  if (!remaining) {
    finish("Pausa concluída. Retome o seu dia no seu ritmo.");
  }
}

button.hidden = false;
button.addEventListener("click", () => {
  if (endsAt) {
    timer.textContent = "1:00";
    finish("Pausa interrompida. Você pode recomeçar quando quiser.");
    return;
  }

  endsAt = performance.now() + 60000;
  status.textContent = "Perceba o movimento da respiração.";
  button.textContent = "Encerrar pausa";
  updateTimer();
  interval = setInterval(updateTimer, 200);
});
