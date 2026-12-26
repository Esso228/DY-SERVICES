// DYBALA SERVICES

document.addEventListener("DOMContentLoaded", function () {

  // Actualiser automatiquement l'année
  const footer = document.querySelector("footer p");

  if (footer) {
    footer.textContent =
      "© " + new Date().getFullYear() + " DYBALA SERVICES";
  }

  // Navigation fluide
  document.querySelectorAll('nav a').forEach(function (link) {
    link.addEventListener("click", function () {
      console.log("Navigation DYBALA SERVICES");
    });
  });

});
