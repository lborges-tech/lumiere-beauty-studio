"use strict";

const mobileMenu = document.querySelector(".mobile-menu");
const toggle = mobileMenu.querySelector("summary");
const menu = mobileMenu.querySelector("nav");
const mobile = window.matchMedia("(max-width: 52rem)");

menu.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  document.querySelector(link.hash)?.focus({ preventScroll: true });
  mobileMenu.open = false;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.open) {
    event.preventDefault();
    toggle.focus();
    mobileMenu.open = false;
  }
});

document.addEventListener("focusin", (event) => {
  if (!mobileMenu.contains(event.target)) mobileMenu.open = false;
});

document.addEventListener("click", (event) => {
  if (mobileMenu.open && !mobileMenu.contains(event.target)) {
    if (menu.contains(document.activeElement)) toggle.focus();
    mobileMenu.open = false;
  }
});

mobile.addEventListener("change", () => {
  mobileMenu.open = false;
});

const service = document.querySelector("#service-select");
const prepare = document.querySelector("#booking-button");
const preview = document.querySelector("#booking-preview");
const message = document.querySelector("#preview-message");
const copy = document.querySelector("#copy-message");
const status = document.querySelector("#booking-status");

function resetPreview() {
  preview.hidden = true;
  message.value = "";
  status.textContent = "";
}

for (const link of document.querySelectorAll("[data-service]")) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    service.value = link.dataset.service;
    resetPreview();
  });
}

service.addEventListener("change", resetPreview);

prepare.addEventListener("click", () => {
  const name = service.selectedOptions[0].textContent;
  message.value = service.value
    ? `Olá! Gostaria de consultar valores e disponibilidade para ${name}. Poderiam me orientar?`
    : "Olá! Gostaria de conhecer os serviços da Lumière e receber uma orientação sobre o agendamento.";
  preview.hidden = false;
  status.textContent = "Mensagem de exemplo preparada.";
});

copy.addEventListener("click", async () => {
  const text = message.value;

  try {
    await navigator.clipboard.writeText(text);
    if (!preview.hidden && message.value === text) status.textContent = "Mensagem copiada.";
  } catch {
    if (preview.hidden || message.value !== text) return;
    message.focus();
    message.select();
    status.textContent = "Texto selecionado para copiar manualmente.";
  }
});

service.disabled = false;
prepare.disabled = false;
document.querySelector("#year").textContent = new Date().getFullYear();
