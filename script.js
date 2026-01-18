document.addEventListener("DOMContentLoaded", () => {

  const btn = document.getElementById("btnAbrir");
  const portada = document.getElementById("portada");
  const flores = document.getElementById("floresAnimadas");
  const contenido = document.getElementById("contenido");

  btn.addEventListener("click", () => {

    flores.classList.add("mostrar");

    setTimeout(() => {
      portada.style.display = "none";
      flores.classList.remove("mostrar");

      contenido.style.display = "block";
      contenido.style.opacity = "1";

      document.querySelectorAll(".animar").forEach(el => {
        el.classList.add("visible");
      });

    }, 1500);
  });

});
document.addEventListener("DOMContentLoaded", () => {

  /* ===== BOTÓN ABRIR INVITACIÓN ===== */
  const btn = document.getElementById("btnAbrir");
  const portada = document.getElementById("portada");
  const flores = document.getElementById("floresAnimadas");
  const contenido = document.getElementById("contenido");

  if (btn) {
    btn.addEventListener("click", () => {
      flores.classList.add("mostrar");

      setTimeout(() => {
        portada.style.display = "none";
        flores.classList.remove("mostrar");
        contenido.style.display = "block";
        contenido.classList.add("mostrar");

        document.querySelectorAll(".animar").forEach(el => {
          el.classList.add("visible");
        });

      }, 1800);
    });
  }

  /* ===== CONTADOR XV ===== */
  const fechaEvento = new Date("April 18, 2026 18:00:00").getTime();

  function actualizarContador() {
    const ahora = new Date().getTime();
    const diff = fechaEvento - ahora;

    if (diff <= 0) {
      document.querySelector(".contador").innerHTML = "🎉 ¡Hoy es el gran día! 🎉";
      return;
    }

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diff / (1000 * 60)) % 60);
    const segundos = Math.floor((diff / 1000) % 60);

    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;
    document.getElementById("segundos").textContent = segundos;
  }

  actualizarContador();
  setInterval(actualizarContador, 1000);
});
