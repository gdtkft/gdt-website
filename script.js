const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Menü bezárása" : "Menü megnyitása");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const pageLang = document.documentElement.lang;
    const isEnglish = pageLang === "en";
    const isGerman = pageLang === "de";
    const subject = encodeURIComponent(isEnglish ? "Enquiry – Great Deal Trading website" : isGerman ? "Anfrage – Great Deal Trading Website" : "Érdeklődés – Great Deal Trading weboldal");
    const body = encodeURIComponent(
      isEnglish ? `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nTopic: ${data.get("topic")}\n\nMessage:\n${data.get("message")}` : isGerman ? `Name: ${data.get("name")}\nE-Mail: ${data.get("email")}\nThema: ${data.get("topic")}\n\nNachricht:\n${data.get("message")}` : `Név: ${data.get("name")}\nE-mail: ${data.get("email")}\nTéma: ${data.get("topic")}\n\nÜzenet:\n${data.get("message")}`
    );
    const recipient = "info@gdtkft.hu";
    const status = document.getElementById("formStatus");
    if (status) status.textContent = isEnglish ? "Your default email application will open with the message prepared." : isGerman ? "Ihr Standard-E-Mail-Programm öffnet sich mit der vorbereiteten Nachricht." : "A levelezőprogram megnyitásához kattints az alábbi gombra.";
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
}
