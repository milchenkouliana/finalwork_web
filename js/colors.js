// Палитры, контрастность и копирование HEX-кодов.
import { state, palettes, colorRoles } from './state.js';

function luminance(hex) {
    const rgb = hex.slice(1).match(/.{2}/g).map(value => {
        const c = parseInt(value, 16) / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

export function contrast(a, b) {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function readableInk(background, preferred, colors) {
    if (contrast(background, preferred) >= 4.5) return preferred;
    return [...colors, '#FFFFFF', '#000000'].sort((a, b) =>
        contrast(background, b) - contrast(background, a))[0];
}

async function copyCode(code) {
    if (navigator.clipboard && window.isSecureContext) {
        try { await navigator.clipboard.writeText(code); return; } catch (_) { /* Запасной способ. */ }
    }
    const previous = document.activeElement;
    const field = document.createElement('textarea');
    field.value = code;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    try {
        field.select();
        if (!document.execCommand('copy')) throw new Error('Копирование недоступно');
    } finally {
        field.remove();
        previous?.focus();
    }
}

export function initColors(update, notify) {
    document.querySelectorAll('.palette').forEach(button => {
        button.addEventListener('click', () => update({ paletteId: Number(button.dataset.palette) }));
    });
    document.querySelectorAll('#colorCodes .code-cell').forEach(button => {
        button.addEventListener('click', async () => {
            const code = button.dataset.color;
            try {
                await copyCode(code);
                notify(`Скопировано ${code}`);
            } catch (_) {
                notify(`Не удалось скопировать. Код ${code}`);
            }
        });
    });
}

export function renderColors() {
    const palette = palettes[state.paletteId];
    const [bg, fg] = palette.colors;
    const accent = palette.colors[palette.accent];
    const other = palette.colors[palette.accent === 2 ? 3 : 2];
    const variables = {
        bg, fg, accent, other,
        small: readableInk(bg, fg, palette.colors),
        onaccent: readableInk(accent, other, palette.colors),
        onother: readableInk(other, fg, palette.colors),
        bookink: readableInk(fg, bg, palette.colors)
    };
    for (const [key, value] of Object.entries(variables)) {
        document.documentElement.style.setProperty(`--${key}`, value);
    }
    document.querySelectorAll('.palette').forEach(button => {
        button.setAttribute('aria-pressed', String(Number(button.dataset.palette) === state.paletteId));
    });
    const roles = colorRoles(palette);
    // Обновляем существующие кнопки, не теряя клавиатурный фокус.
    document.querySelectorAll('#colorCodes .code-cell').forEach((button, i) => {
        const code = palette.colors[i];
        button.dataset.color = code;
        button.setAttribute('aria-label', `Копировать ${roles[i]} ${code}`);
        button.querySelector('.color-swatch').dataset.color = code;
        button.querySelector('b').textContent = code;
        button.querySelector('small').textContent = `${roles[i]} / копировать`;
    });
}
