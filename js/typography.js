// Выбор шрифта, размера и собственного текста.
import { state, fonts } from './state.js';

export function initTypography(update) {
    document.querySelectorAll('.font-option').forEach(button => {
        button.addEventListener('click', () => update({ fontId: Number(button.dataset.font) }));
    });
    document.getElementById('previewText').addEventListener('input', event => {
        update({ previewText: event.target.value });
    });
    document.getElementById('fontSize').addEventListener('input', event => {
        update({ fontSize: Number(event.target.value) });
    });
}

export function syncTypographyFields() {
    document.getElementById('previewText').value = state.previewText;
    document.getElementById('fontSize').value = state.fontSize;
}

export function renderTypography() {
    const font = fonts[state.fontId];
    const style = document.documentElement.style;
    style.setProperty('--face', `"${font.name}", ${font.family}`);
    style.setProperty('--size', `${state.fontSize}px`);
    style.setProperty('--art-scale', state.fontSize / 72);
    document.querySelectorAll('.font-option').forEach(button => {
        button.setAttribute('aria-pressed', String(Number(button.dataset.font) === state.fontId));
    });
    document.getElementById('activeFontLabel').textContent = `${font.name} / Кириллица`;
    document.getElementById('typePreview').textContent = state.previewText || 'Ваш текст';
    document.getElementById('sizeValue').textContent = `${state.fontSize} px`;
}
