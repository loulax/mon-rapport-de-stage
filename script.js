// Déplacement fluide du curseur custom
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX - 10 + 'px';
  cursor.style.top = e.clientY - 10 + 'px';
});

// Grossissement du pointeur au survol des éléments
document.querySelectorAll('a, button, .card').forEach(elem => {
  elem.addEventListener('mouseenter', () => cursor.style.transform = 'scale(1.4)');
  elem.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
});

// Soumission Ajax pour le formulaire Formspree
const contactForm = document.getElementById("my-form");
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("submit-btn");
    btn.innerText = "ENVOI EN COURS...";
    btn.disabled = true;

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        contactForm.style.display = "none";
        document.getElementById("success-message").style.display = "block";
      } else {
        throw new Error();
      }
    } catch (error) {
      btn.innerText = "ERREUR DE LIEN";
      btn.disabled = false;
      alert("Erreur ! L'identifiant du formulaire est incorrect ou non configuré.");
    }
  });
}