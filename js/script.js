
"use strict";

const textInput = document.getElementById("text-input");

const wordCount = document.getElementById("word-count");
const characterCount = document.getElementById("character-count");
const characterNoSpaces = document.getElementById("character-no-spaces");

const readingTime = document.getElementById("reading-time");
const readingSpeed = document.getElementById("reading-speed");

const clearButton = document.getElementById("clear-button");
const inputFeedback = document.getElementById("input-feedback");
const timeDescription = document.getElementById("time-description");

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function countWords(text) {
    const cleanedText = text.trim();

    if (!cleanedText) {
        return 0;
    }

    return cleanedText.split(/\s+/u).length;
}

function formatReadingTime(words, speed) {
    if (words === 0) {
        return "0 min";
    }

    const exactMinutes = words / speed;

    if (exactMinutes < 1) {
        return "Menos de 1 min";
    }

    const totalMinutes = Math.ceil(exactMinutes);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (hours === 0) {
        return `${totalMinutes} ${totalMinutes === 1 ? "minuto" : "minutos"}`;
    }

    const hourLabel = hours === 1 ? "hora" : "horas";

    if (minutes === 0) {
        return `${hours} ${hourLabel}`;
    }

    return `${hours} ${hourLabel} e ${minutes} min`;
}

function updateAnalysis() {
    const text = textInput.value;
    const words = countWords(text);
    const characters = text.length;
    const charactersWithoutSpaces = text.replace(/\s/g, "").length;
    const speed = Number(readingSpeed.value);

    wordCount.textContent = words.toLocaleString("pt-BR");
    characterCount.textContent = characters.toLocaleString("pt-BR");
    characterNoSpaces.textContent =
        charactersWithoutSpaces.toLocaleString("pt-BR");

    readingTime.textContent = formatReadingTime(words, speed);

    clearButton.disabled = text.length === 0;

    if (words === 0) {
        inputFeedback.textContent = "Aguardando texto...";
        timeDescription.textContent =
            "Insira um texto para calcular o tempo estimado.";
        return;
    }

    inputFeedback.textContent =
        `${words.toLocaleString("pt-BR")} ${words === 1 ? "palavra" : "palavras"} identificadas.`;

    timeDescription.textContent =
        `Estimativa considerando uma velocidade de ${speed} palavras por minuto.`;
}

function clearText() {
    textInput.value = "";
    updateAnalysis();
    textInput.focus();
}

function updateThemeInterface(isLight) {
    themeIcon.textContent = isLight ? "☾" : "☀";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Ativar tema escuro" : "Ativar tema claro"
    );

    themeToggle.setAttribute("aria-pressed", String(isLight));

    if (themeColorMeta) {
        themeColorMeta.setAttribute(
            "content",
            isLight ? "#f5f7f8" : "#0b1014"
        );
    }
}

function toggleTheme() {
    const isLight = document.documentElement.dataset.theme !== "light";

    if (isLight) {
        document.documentElement.dataset.theme = "light";
    } else {
        delete document.documentElement.dataset.theme;
    }

    updateThemeInterface(isLight);
}

textInput.addEventListener("input", updateAnalysis);
readingSpeed.addEventListener("change", updateAnalysis);
clearButton.addEventListener("click", clearText);
themeToggle.addEventListener("click", toggleTheme);

// Estado inicial.
updateAnalysis();

updateThemeInterface(
    document.documentElement.dataset.theme === "light"
);
