// Точка входа. Связывает все разделы через единое состояние.
import { setState, resetState } from './state.js';
import { loadDraft, saveDraft } from './storage.js';
import { initBrief, syncBriefFields, renderBrief } from './brief.js';
import { initColors, renderColors } from './colors.js';
import { initTypography, syncTypographyFields, renderTypography } from './typography.js';
import { initLayouts, renderLayouts, fitArtworks } from './layouts.js';

let toastTimer;
function notify(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function render() {
    renderColors();
    renderTypography();
    renderBrief();
    renderLayouts();
}

function syncFields() {
    syncBriefFields();
    syncTypographyFields();
}

function update(changes) {
    setState(changes);
    render();
    saveDraft();
}

function init() {
    loadDraft();
    initBrief(update);
    initColors(update, notify);
    initTypography(update);
    initLayouts(update);
    document.getElementById('reset').addEventListener('click', () => {
        resetState();
        syncFields();
        render();
        saveDraft();
        notify('Демонстрационные настройки восстановлены');
    });
    syncFields();
    render();
    let frame;
    window.addEventListener('resize', () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(fitArtworks);
    });
    if (document.fonts) document.fonts.ready.then(fitArtworks);
}

// Модуль запускается после готовности HTML.
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
    init();
}
