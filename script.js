"use strict";

const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");
const mobile = window.matchMedia("(max-width: 52rem)");

function setMenu(open) {
  menu.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") === "false");
});

menu.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!mobile.matches || !link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  setMenu(false);
  document.querySelector(link.hash)?.focus({ preventScroll: true });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    setMenu(false);
    toggle.focus();
  }
});

document.addEventListener("focusin", (event) => {
  if (event.target !== toggle && !menu.contains(event.target)) setMenu(false);
});

document.addEventListener("click", (event) => {
  if (!toggle.contains(event.target) && !menu.contains(event.target)) {
    if (mobile.matches && menu.contains(document.activeElement)) toggle.focus();
    setMenu(false);
  }
});

mobile.addEventListener("change", () => {
  if (mobile.matches && menu.contains(document.activeElement)) toggle.focus();
  setMenu(false);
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
document.body.classList.remove("no-js");
