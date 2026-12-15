const navToggle = document.querySelector(".nav-toggle");
const navigation = document.querySelector("#main-navigation");

navToggle?.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation?.classList.toggle("is-open", !isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navToggle?.setAttribute("aria-expanded", "false");
        navToggle?.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
    });
});

const year = document.querySelector("#year");
if (year) {
    year.textContent = new Date().getFullYear();
}
