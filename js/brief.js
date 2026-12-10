// Название, слоган, проверка обязательных полей.
import { state, brandName, brandSlogan } from './state.js';

const fields = [
    ['brandName', 'name', 'nameError'],
    ['brandSlogan', 'slogan', 'sloganError']
];

export function initBrief(update) {
    for (const [id, key] of fields) {
        document.getElementById(id).addEventListener('input', event => {
            update({ [key]: event.target.value });
        });
    }
}

export function syncBriefFields() {
    for (const [id, key] of fields) document.getElementById(id).value = state[key];
}

export function validateBrief(focusInvalid = false) {
    let firstInvalid = null;
    for (const [id, key, errorId] of fields) {
        const input = document.getElementById(id);
        const empty = !state[key].trim();
        input.setAttribute('aria-invalid', String(empty));
        document.getElementById(errorId).textContent = empty
            ? 'Заполните поле. Пока показан демонстрационный текст.' : '';
        if (empty && !firstInvalid) firstInvalid = input;
    }
    if (focusInvalid && firstInvalid) firstInvalid.focus();
    return !firstInvalid;
}

export function renderBrief() {
    const name = brandName();
    const slogan = brandSlogan();
    document.querySelectorAll('.brand-name').forEach(element => element.textContent = name);
    document.querySelectorAll('.brand-slogan').forEach(element => element.textContent = slogan);
    document.title = `${name} | Интерактивный брендбук`;
    const title = document.querySelector('.hero-title');
    title.style.fontSize = name.length > 26 ? 'clamp(28px, 5vw, 68px)' : '';
    document.querySelector('.hero-bottom .slogan').style.overflowWrap = 'anywhere';
    const book = document.querySelector('.book.first .book-name');
    book.style.fontSize = name.length > 25 ? 'clamp(12px, 1.5vw, 22px)' : '';
    validateBrief();
}
