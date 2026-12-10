// Две композиции, итоговые данные, печать и PDF.
import { state, palettes, fonts, layouts, brandName, brandSlogan, colorRoles } from './state.js';
import { validateBrief } from './brief.js';

export function initLayouts(update) {
    document.querySelectorAll('.layout-btn').forEach(button => {
        button.addEventListener('click', () => update({ layoutId: button.dataset.layout }));
    });
    for (const id of ['pdf', 'topPdf']) {
        document.getElementById(id).addEventListener('click', async () => {
            if (!validateBrief(true)) return;
            if (document.fonts) await document.fonts.ready;
            fitArtworks();
            window.print();
        });
    }
    window.addEventListener('beforeprint', fitArtworks);
    window.addEventListener('afterprint', fitArtworks);
}

export function renderLayouts() {
    const palette = palettes[state.paletteId];
    const font = fonts[state.fontId];
    const layout = layouts[state.layoutId];
    document.querySelectorAll('.layout-btn').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.layout === state.layoutId));
    });
    document.querySelectorAll('.artwork').forEach(art => {
        art.classList.toggle('modular', state.layoutId === 'modular');
    });
    document.getElementById('selectionSummary').textContent =
        `${palette.name} / ${font.name} / ${state.fontSize} px / ${layout}`;
    // Обновляем итог для печати безопасно, без вставки HTML из полей ввода.
    const summary = document.getElementById('printSummary');
    summary.querySelector('h2').textContent = brandName();
    const lines = [
        'Независимое книжное издательство', brandSlogan(),
        `Аудитория: ${state.audience}`, `Цель: ${state.goal}`, `Характер: ${state.character}`,
        `Палитра: ${palette.name}`, `Шрифт: ${font.name} / ${state.fontSize} px`,
        `Композиция: ${layout}`
    ];
    summary.querySelectorAll('p').forEach((p, i) => p.textContent = lines[i]);
    const roles = colorRoles(palette);
    summary.querySelectorAll('.print-swatch').forEach((swatch, i) => {
        swatch.querySelector('i').dataset.color = palette.colors[i];
        swatch.querySelector('span').textContent = `${palette.colors[i]} / ${roles[i]}`;
    });
    // Краткий бриф и цвета доступны и на экране, а не только в печати.
    let details = document.getElementById('screenSummary');
    if (!details) {
        details = document.createElement('div');
        details.id = 'screenSummary';
        document.getElementById('selectionSummary').after(details);
    }
    details.replaceChildren();
    for (const line of [brandName(), brandSlogan(), ...lines.slice(2, 5), palette.colors.join(' / ')]) {
        const p = document.createElement('p');
        p.textContent = line;
        p.style.overflowWrap = 'anywhere';
        details.append(p);
    }
    fitArtworks();
}

// Уменьшаем заголовки только тогда, когда они не помещаются в носитель.
export function fitArtworks() {
    document.querySelectorAll('.artwork').forEach(art => {
        const title = art.querySelector('.art-title');
        const slogan = art.querySelector('.art-slogan');
        const shape = art.querySelector('.art-shape');
        title.style.fontSize = '';
        slogan.style.fontSize = '';
        shape.style.display = '';
        const titleSize = parseFloat(getComputedStyle(title).fontSize);
        const sloganSize = parseFloat(getComputedStyle(slogan).fontSize);
        const bottom = () => art.getBoundingClientRect().bottom - parseFloat(getComputedStyle(art).paddingBottom);
        const fits = () => [...art.children].filter(el => getComputedStyle(el).display !== 'none')
            .every(el => el.getBoundingClientRect().bottom <= bottom() + 1);
        let size = titleSize;
        while (!fits() && size > 12) {
            size = Math.max(12, size - 2);
            title.style.fontSize = `${size}px`;
        }
        if (!fits()) shape.style.display = 'none';
        let small = sloganSize;
        while (!fits() && small > 8) {
            small = Math.max(8, small - 1);
            slogan.style.fontSize = `${small}px`;
        }
    });
}
